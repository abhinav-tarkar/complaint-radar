"""Checks the CSV files before they are published: columns, types, ranges, dates, sources, and that the page matches.
Run: python validate.py   (Python 3 standard library only; exits 1 on any problem)

as_of is the last day of the period a row describes. It is not the day the figure was published or copied."""
import calendar, csv, datetime, pathlib, re, sys

HERE = pathlib.Path(__file__).resolve().parent
MONTH = re.compile(r"^\d{4}-(0[1-9]|1[0-2])$")
problems = []


def month_end(month):
    year, m = map(int, month.split("-"))
    return datetime.date(year, m, calendar.monthrange(year, m)[1])


def number(low, high):
    def check(value):
        if not re.fullmatch(r"-?\d+(\.\d+)?", value):
            return "is not a plain number"
        return None if low <= float(value) <= high else f"is outside {low} to {high}"
    return check


def text(value):
    return None if value and value == value.strip() else "is empty or has stray spaces"


def url(value):
    return None if re.fullmatch(r"https://[^\s/]+\.[^\s]+", value) else "is not an https link"


def month(value):
    return None if MONTH.match(value) else "is not YYYY-MM"


def date(value):
    try:
        day = datetime.date.fromisoformat(value)
    except ValueError:
        return "is not a YYYY-MM-DD date"
    return None if day <= datetime.date.today() else "is in the future"


def load(name, schema, key):
    """Returns the rows, after checking that the columns match the schema exactly and every value passes its check."""
    before = len(problems)
    with open(HERE / name, encoding="utf-8", newline="") as f:
        reader = csv.DictReader(f, strict=True)
        rows = list(reader)
    if reader.fieldnames != list(schema):
        problems.append(f"{name}: columns are {reader.fieldnames}, expected {list(schema)}")
        return []
    if not rows:
        problems.append(f"{name}: no rows")
    for line, row in enumerate(rows, start=2):
        if None in row or None in row.values():
            problems.append(f"{name} row {line}: wrong number of values")
            continue
        for column, check in schema.items():
            error = check(row[column])
            if error:
                problems.append(f"{name} row {line}: {column} '{row[column]}' {error}")
    keys = [tuple(r[k] for k in key) for r in rows]
    if len(keys) != len(set(keys)):
        problems.append(f"{name}: duplicate {' + '.join(key)}")
    return rows if len(problems) == before else []


def page_date(expected):
    """The date on the page must be the newest as_of in the data."""
    found = re.search(r'<time id="as-of" datetime="([^"]+)">([^<]+)</time>', (HERE / "index.html").read_text(encoding="utf-8"))
    label = f"{expected.day} {expected:%B %Y}"
    if not found or found.groups() != (expected.isoformat(), label):
        problems.append(f"index.html: the as-of date should be {expected.isoformat()} ({label})")


rows = load("data.csv", {"category": text, "share_pct_fy25": number(0, 100), "source": text, "source_url": url, "as_of": date}, ["category"])
if rows:
    total = sum(float(r["share_pct_fy25"]) for r in rows)
    if abs(total - 100) > 0.05:
        problems.append(f"data.csv: shares add up to {total:.2f}, not 100")
    dates = {r["as_of"] for r in rows}
    if dates != {"2025-03-31"}:
        problems.append(f"data.csv: every row should be as of 2025-03-31, the end of FY 2024-25; found {sorted(dates)}")
    page_date(datetime.date(2025, 3, 31))
    page = (HERE / "index.html").read_text(encoding="utf-8")
    for r in rows:
        if not re.search(rf"\b{re.escape(str(float(r['share_pct_fy25'])))}0?\b", page):
            problems.append(f"index.html: {r['category']} {r['share_pct_fy25']}% is not on the page")

for p in problems:
    print("FAIL ", p)
print("Problems found." if problems else "All data checks passed. Data as of 2025-03-31.")
sys.exit(bool(problems))
