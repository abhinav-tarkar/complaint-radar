// Light and dark, folded sections that open when linked to, and printing with everything open. Used by all three pages.
(() => {
const T = document.querySelector(".theme"), root = document.documentElement;
const dark = () => root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme:dark)").matches;
const name = () => { T.textContent = dark() ? "Light" : "Dark"; T.setAttribute("aria-label", `Switch to ${dark() ? "light" : "dark"} mode`); };
T.addEventListener("click", () => { root.dataset.theme = dark() ? "light" : "dark"; try { localStorage.setItem("theme", root.dataset.theme); } catch {} name(); }); name();
const open = () => { const t = /^#[\w-]+$/.test(location.hash) && document.querySelector(location.hash), d = t && t.closest("details"); if (d) { d.open = true; t.scrollIntoView(); } };
open(); addEventListener("hashchange", open);
let folded = []; addEventListener("beforeprint", () => { folded = [...document.querySelectorAll("details:not([open])")]; for (const d of folded) d.open = true; }); addEventListener("afterprint", () => { for (const d of folded) d.open = false; });
})();
