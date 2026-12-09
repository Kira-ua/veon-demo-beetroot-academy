// Page chrome: header state after the hero, the mobile menu, the bottom contact bar on phones.
const header = document.querySelector<HTMLElement>("[data-header]");
const hero = document.getElementById("hero");
const bar = document.querySelector<HTMLElement>("[data-mobile-bar]");

if (header && hero && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(([entry]) => {
    const past = !entry.isIntersecting;
    header.classList.toggle("is-solid", past);
    bar?.classList.toggle("is-shown", past);
    if (bar) bar.inert = !past;
  }, { rootMargin: "-64px 0px 0px 0px", threshold: 0 });
  io.observe(hero);
} else {
  header?.classList.add("is-solid");
  bar?.classList.add("is-shown");
}
if (bar && !bar.classList.contains("is-shown")) bar.inert = true;

const menu = document.querySelector<HTMLElement>("[data-menu]");
const openBtn = document.querySelector<HTMLButtonElement>("[data-menu-open]");
const closeBtn = document.querySelector<HTMLButtonElement>("[data-menu-close]");

function openMenu() {
  if (!menu || !openBtn) return;
  menu.hidden = false;
  requestAnimationFrame(() => menu.classList.add("is-open"));
  openBtn.setAttribute("aria-expanded", "true");
  document.documentElement.style.overflow = "hidden";
  closeBtn?.focus();
}
function closeMenu(restoreFocus = true) {
  if (!menu || !openBtn || menu.hidden) return;
  menu.classList.remove("is-open");
  menu.hidden = true;
  openBtn.setAttribute("aria-expanded", "false");
  document.documentElement.style.overflow = "";
  if (restoreFocus) openBtn.focus();
}
openBtn?.addEventListener("click", openMenu);
closeBtn?.addEventListener("click", () => closeMenu());
menu?.querySelectorAll("[data-menu-link]").forEach((a) => a.addEventListener("click", () => closeMenu(false)));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
  if (e.key === "Tab" && menu && !menu.hidden) {
    const f = menu.querySelectorAll<HTMLElement>("a[href], button");
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});
window.matchMedia("(min-width: 75rem)").addEventListener("change", (e) => { if (e.matches) closeMenu(false); });
