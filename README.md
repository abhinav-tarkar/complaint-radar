# Complaint Radar

[![Live](https://img.shields.io/badge/Try_the_prototype-open-a8b08c?style=flat-square&logo=github&logoColor=black)](https://abhinav-tarkar.github.io/complaint-radar/prototype.html) ![Python](https://img.shields.io/badge/Python-3-3776AB?style=flat-square&logo=python&logoColor=white) ![No dependencies](https://img.shields.io/badge/dependencies-none-success?style=flat-square) [![License: MIT](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)

**Credit cards became the second-largest complaint category at the RBI Ombudsman in FY25.** This project turns that data into an in-app dispute tracker, built as a clickable prototype with a usability test plan.

[**Try the prototype**](https://abhinav-tarkar.github.io/complaint-radar/prototype.html) · [Live dashboard](https://abhinav-tarkar.github.io/complaint-radar/) · [Portfolio](https://abhinav-tarkar.github.io/)

![Dispute tracker prototype](docs/prototype.webp)

## The signal

| Measure (FY 2024-25) | Value |
| --- | --- |
| Complaints under RBI's Integrated Ombudsman Scheme | 13.34 lakh (+13.55%) |
| Credit card complaints | 50,811 (+20.04%) |
| Credit cards' share of complaints | 17.15%, second after loans |

## Why customers escalate

From two years in customer care, and again at Axis Bank: people escalate when they can't see what is happening to a dispute. They get a reference number, no timeline, and call again to explain the problem from the start.

## The product

An in-app dispute tracker with stage-by-stage status, an SLA countdown that turns amber when a step runs late, document upload, automatic refund of credit balances (the issue behind an RBI penalty on one issuer in 2025), and proactive updates.

**North star:** ombudsman escalations per 10,000 cards. **Guardrails:** chargeback loss rate, time to first response, CSAT.

## The operations side

A promised date only helps if the team can keep it. [`ops.html`](https://abhinav-tarkar.github.io/complaint-radar/ops.html) is the disputes team's queue: every open dispute ranked by time left before its current step misses its SLA, breaches first, repeat callers breaking ties, with what the cardholder was told beside each one. Sample data and illustrative SLAs.

## Usability test plan

Five cardholders, five tasks: find status, understand interest on a disputed amount, raise a dispute, spot a delay, get a credit balance back. The design changes wherever two or more people fail the same task. *Status: not yet run.*

![Complaint Radar dashboard](docs/screenshot.webp)

## How to use

**1. View it online (no setup).** Open the [clickable prototype](https://abhinav-tarkar.github.io/complaint-radar/prototype.html). It works on phones and desktops.

**2. Run it on your computer.** You need [Python 3](https://www.python.org/downloads/). Nothing else to install: the script uses only the standard library.

```bash
git clone https://github.com/abhinav-tarkar/complaint-radar.git
cd complaint-radar
python3 analysis.py        # on Windows: python analysis.py
```

It prints each complaint category's share as a bar chart and works out the FY24 credit card complaint count from the FY25 growth rate.

To view the dashboard offline, open `index.html` in any browser (double-click it). It's a single self-contained file, so no server is needed.

**Try the prototype as a test participant would.** Open `prototype.html` and attempt the five tasks from the usability test plan above: find a dispute's status, understand interest on a disputed amount, raise a dispute, spot a delayed step, and get a credit balance back. It uses sample data only, so nothing you click is real.

**3. Reuse the data.** The CSV files open in Excel or Google Sheets and load with one line of pandas. Every row has a `source_url`, so you can check any number against the original release. For the same data across all projects, see [India Payments Data](https://github.com/abhinav-tarkar/india-payments-data).

> **The CSV files here are copies.** They come from [india-payments-data](https://github.com/abhinav-tarkar/india-payments-data), the one place to change a number. A check fails if a copy is edited by hand, and every Monday a pull request brings in new rows.

## Data dates and checks

Data as of **31 March 2025**. Each row has an `as_of` date: the last day of the period it describes, not the day it was published.

```bash
python3 validate.py
```

This checks the columns, number ranges, dates, source links and totals, and that the page shows the same figures. It runs on every push.

## Files

| File | Contents |
| --- | --- |
| `prototype.html` | Clickable prototype (open in a browser; sample data only) |
| `ops.html` | Operations queue for the disputes team (sample data) |
| `index.html` | Dashboard |
| `validate.py` | Data checks |
| `board.js`, `board.css`, `page.js`, `fonts/` | The disputes board (sample data, ranking, moving rows) and the look shared by all three pages |
| `data.csv`, `analysis.py` | Complaint shares by category and the script behind the numbers |

## Contributing

Corrections are welcome, especially with a link to the official release. See [CONTRIBUTING.md](CONTRIBUTING.md).

---

Part of [Abhinav Kumar Tarkar's product portfolio](https://abhinav-tarkar.github.io/). Figures are compiled from public RBI and NPCI releases as reported in the press; every row links to its source. Product proposals are my own and do not reflect any employer's plans.
