/* Header menu and the light/dark switch, used by every RIFAH page. */
const root = document.documentElement;
const nav = document.getElementById("n");
const button = document.getElementById("m");
const groups = [...nav.querySelectorAll(".dd")];
const unfold = (group, open) => {
  group.classList.toggle("open", open);
  group.querySelector(".dh").setAttribute("aria-expanded", String(open));
};
const show = (open) => {
  nav.classList.toggle("open", open);
  root.classList.toggle("lock", open);
  button.setAttribute("aria-expanded", String(open));
  button.setAttribute("aria-label", open ? "Close menu" : "Menu");
  /* the group of the page being read starts open */
  if (open) groups.forEach((g) => unfold(g, g.classList.contains("cur")));
};
button.onclick = () => show(!nav.classList.contains("open"));
nav.onclick = (event) => {
  const head = event.target.closest(".dh");
  if (head) {
    const mine = head.parentElement;
    const open = !mine.classList.contains("open");
    groups.forEach((g) => unfold(g, g === mine && open));
  } else if (event.target.closest("a")) show(false);
};
addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (nav.classList.contains("open")) {
    show(false);
    button.focus();
  }
  if (nav.contains(document.activeElement)) document.activeElement.blur();
});
/* turning a tablet can bring back the full menu */
matchMedia("(min-width: 1260px)").addEventListener("change", () => show(false));

const theme = document.getElementById("th");
const name = () =>
  theme.setAttribute(
    "aria-label",
    `Switch to the ${root.dataset.theme === "dark" ? "light" : "dark"} version`,
  );
theme.onclick = () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("rifah-theme", root.dataset.theme);
  } catch {
    /* storage is off: the choice lasts for this page */
  }
  name();
  dispatchEvent(new Event("rifah-theme"));
};
name();

const shrink = () =>
  document.querySelector(".top").classList.toggle("s", scrollY > 60);
addEventListener("scroll", shrink, { passive: true });
shrink();
