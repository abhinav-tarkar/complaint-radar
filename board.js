// The disputes board: sample data, ranking, filters and the moving rows. Used by index.html (top five) and ops.html (all).
(() => {
const NOW = new Date(2026, 10, 9, 11, 0); // the demo clock never moves, so the board always looks the same
const d = (day, h) => new Date(2026, 10, day, h || 18, 0);
const data = [
  {id:"DSP-20418",what:"Duplicate charge · ShopKart",amt:3499,stage:"With merchant / network",team:"Chargebacks",due:d(14,18),contacts:1},
  {id:"DSP-20431",what:"Item not received · ShopKart",amt:2199,stage:"Raised",team:"Disputes desk",due:d(10,11),contacts:0},
  {id:"DSP-20377",what:"Refund not credited · TravelNest",amt:12480,stage:"With merchant / network",team:"Chargebacks",due:d(8,18),contacts:4},
  {id:"DSP-20402",what:"Charged after cancelling · StreamPlus",amt:649,stage:"Under review",team:"Disputes desk",due:d(9,17),contacts:2},
  {id:"DSP-20395",what:"Wrong amount · Metro Fuel",amt:1800,stage:"Final decision",team:"Disputes desk",due:d(9,13),contacts:3},
  {id:"DSP-20389",what:"Credit balance refund request",amt:1240,stage:"Credit balance refund",team:"Payments ops",due:d(7,18),contacts:2},
  {id:"DSP-20412",what:"EMI not converted · PhoneHub",amt:24999,stage:"Under review",team:"Disputes desk",due:d(11,18),contacts:1},
  {id:"DSP-20366",what:"Not recognised · overseas site",amt:5320,stage:"With merchant / network",team:"Chargebacks",due:d(10,18),contacts:2},
  {id:"DSP-20425",what:"Duplicate charge · FreshCart",amt:842,stage:"Raised",team:"Disputes desk",due:d(9,20),contacts:0},
  {id:"DSP-20398",what:"Refund not credited · StyleLane",amt:2750,stage:"With merchant / network",team:"Chargebacks",due:d(16,18),contacts:1},
  {id:"DSP-20409",what:"Annual fee reversal",amt:1499,stage:"Under review",team:"Disputes desk",due:d(10,15),contacts:3},
  {id:"DSP-20416",what:"Credit balance refund request",amt:310,stage:"Credit balance refund",team:"Payments ops",due:d(10,15),contacts:0},
  {id:"DSP-20381",what:"Service not provided · FitZone",amt:4800,stage:"Final decision",team:"Disputes desk",due:d(11,12),contacts:1},
  {id:"DSP-20420",what:"Charged twice · CityCabs",amt:236,stage:"Under review",team:"Disputes desk",due:d(12,18),contacts:0},
  {id:"DSP-20372",what:"Item damaged · HomeMart",amt:7990,stage:"With merchant / network",team:"Chargebacks",due:d(13,18),contacts:2},
  {id:"DSP-20429",what:"Late fee charged in error",amt:500,stage:"Raised",team:"Disputes desk",due:d(9,15),contacts:1}
];
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const day = (t) => t.getDate() + " " + MON[t.getMonth()], at = (t) => day(t) + ", " + String(t.getHours()).padStart(2, "0") + ":00";
const rs = (v) => "₹" + v.toLocaleString("en-IN");
const left = (h) => { const a = Math.abs(h), s = a > 24 ? Math.floor(a / 24) + "d " + Math.round(a % 24) + "h" : Math.round(a) + "h"; return h < 0 ? s + " late" : s; };
const LABEL = { breach: "past its deadline", today: "due within 24 hours", risk: "due within 48 hours", ok: "on track" };
const ROUTE = { d: ["Raised", "Under review", "With merchant / network", "Final decision"], r: ["Requested", "Credit balance refund", "Sent to the bank"] };
for (const r of data) {
  r.h = (r.due - NOW) / 36e5;
  r.status = r.h < 0 ? "breach" : r.h <= 24 ? "today" : r.h <= 48 ? "risk" : "ok";
  r.sees = r.h < 0 ? "Delayed. New date " + day(new Date(r.due.getTime() + 2 * 864e5)) : "Update by " + day(r.due);
}
// Late steps first, oldest at the top. Then time left. A tie goes to the customer who has been in touch more often.
const byTime = (a, b) => (a.h < 0) !== (b.h < 0) ? (a.h < 0 ? -1 : 1) : Math.abs(a.h - b.h) > 0.01 ? a.h - b.h : b.contacts - a.contacts;
const SORT = { time: byTime, amount: (a, b) => b.amt - a.amt || byTime(a, b), contacts: (a, b) => b.contacts - a.contacts || byTime(a, b) };
const board = document.querySelector(".board"), full = board.dataset.board === "full", still = matchMedia("(prefers-reduced-motion:reduce)");
const el = (html) => { const t = document.createElement("template"); t.innerHTML = html; return t.content.firstElementChild; };
function row(r) {
  const steps = r.stage === "Credit balance refund" ? ROUTE.r : ROUTE.d, here = steps.indexOf(r.stage);
  const route = steps.map((s, i) => `<li class="${i < here ? "done" : i === here ? "here" : ""}"><b>${s}</b>${i < here ? "Done" : i === here ? (r.h < 0 ? "Was due " : "Due ") + at(r.due) : "Next"}</li>`).join("");
  const li = el(`<li class="job ${r.status}${r.h >= 0 && r.h <= 6 ? " soon" : ""}" style="--f:${Math.max(0, Math.min(1, r.h / 72)).toFixed(3)};--beat:${r.h < 0 ? "1.7s" : (2 + r.h / 6 * 1.6).toFixed(1) + "s"}">
<button type="button" aria-expanded="false" aria-controls="${r.id}"><span class="pos"></span><span class="what"><b><i class="lamp"></i>${r.what.replace(" · ", ", ")}</b><small>${r.id}, ${rs(r.amt)}</small></span><span class="tm"><span class="time">${left(r.h)}</span><span class="gauge"><i></i></span></span><span class="st">${r.stage}</span><span class="team">${r.team}</span><span class="n" title="Times the customer has been in touch">${r.contacts}</span><i class="chev"></i></button>
<div class="more" id="${r.id}"><div><ol class="route">${route}</ol><p class="told">The customer sees “${r.sees}”, and has been in touch ${r.contacts === 1 ? "once" : r.contacts === 2 ? "twice" : r.contacts ? r.contacts + " times" : "no times"}.</p></div></div></li>`);
  li.querySelector("button").setAttribute("aria-label", `${r.what.replace(" · ", ", ")}, ${rs(r.amt)}, ${left(r.h)}${r.h < 0 ? "" : " left"}, ${LABEL[r.status]}`);
  return li;
}
for (const r of data) r.li = row(r);
board.addEventListener("click", (e) => { const b = e.target.closest(".job>button"); if (!b) return; const o = b.getAttribute("aria-expanded") !== "true"; b.setAttribute("aria-expanded", o); b.nextElementSibling.classList.toggle("open", o); });

const state = { sort: "time", stage: "", team: "" };
function render(move) {
  const rows = data.filter((r) => (!state.stage || r.stage === state.stage) && (!state.team || r.team === state.team)).sort(SORT[state.sort]);
  const shown = full ? rows : rows.slice(0, 5), was = new Map([...board.children].map((n) => [n, n.getBoundingClientRect().top]));
  board.replaceChildren(...shown.map((r) => r.li));
  shown.forEach((r, i) => { r.li.querySelector(".pos").textContent = i + 1; });
  // Each row glides from where it was to where it is now, so the eye can follow it.
  if (move && !still.matches) for (const { li } of shown) {
    const from = was.get(li);
    if (from === undefined) li.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220 });
    else { const dy = from - li.getBoundingClientRect().top; if (dy) li.animate([{ transform: `translateY(${dy}px)` }, { transform: "none" }], { duration: 420, easing: "cubic-bezier(.2,.8,.2,1)" }); }
  }
  if (!full) return;
  const n = (s) => rows.filter((r) => r.status === s).length, late = n("breach");
  document.getElementById("count").textContent = `${rows.length} of ${data.length} open disputes`;
  document.getElementById("tally").innerHTML = [[late, late === 1 ? "step past its deadline" : "steps past their deadline", "bad"], [n("today"), "due in the next 24 hours", ""], [(rows.length ? Math.round((rows.length - late) / rows.length * 100) : 0) + "%", "of open steps on time", ""], [rows.length ? (rows.reduce((a, r) => a + r.contacts, 0) / rows.length).toFixed(1) : "0", "contacts per dispute", ""]].map(([v, t, c]) => `<div class="${c}"><b class="big">${v}</b><span>${t}</span></div>`).join("");
}
if (full) {
  const stage = document.getElementById("stage"), team = document.getElementById("team"), seg = document.getElementById("sort");
  for (const v of new Set(data.map((r) => r.stage))) stage.add(new Option(v, v));
  for (const v of new Set(data.map((r) => r.team))) team.add(new Option(v, v));
  // The address keeps the view, so it can be shared: ops.html#sort=amount&team=Chargebacks
  const read = () => { const q = new URLSearchParams(location.hash.slice(1)); state.sort = SORT[q.get("sort")] ? q.get("sort") : "time"; for (const [k, s] of [["stage", stage], ["team", team]]) state[k] = [...s.options].some((o) => o.value === q.get(k)) ? q.get(k) : ""; };
  const show = (move) => { stage.value = state.stage; team.value = state.team; for (const b of seg.children) b.setAttribute("aria-pressed", b.dataset.sort === state.sort); render(move); };
  const change = () => { const q = new URLSearchParams(Object.entries(state).filter(([k, v]) => v && !(k === "sort" && v === "time"))); history.replaceState(null, "", q.size ? "#" + q : location.pathname + location.search); show(true); };
  seg.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { state.sort = b.dataset.sort; change(); } });
  stage.addEventListener("change", () => { state.stage = stage.value; change(); }); team.addEventListener("change", () => { state.team = team.value; change(); });
  addEventListener("hashchange", () => { read(); show(true); }); read(); show();
} else render();
})();
