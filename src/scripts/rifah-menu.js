/* Header menu, used by every RIFAH page. */
const nav = document.getElementById("n");
const button = document.getElementById("m");
const show = (open) => {
  nav.classList.toggle("open", open);
  button.setAttribute("aria-expanded", String(open));
  button.textContent = open ? "Close" : "Menu";
};
button.onclick = () => show(!nav.classList.contains("open"));
nav.onclick = (event) => {
  if (event.target.closest("a")) show(false);
};
addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (nav.classList.contains("open")) {
    show(false);
    button.focus();
  }
  if (nav.contains(document.activeElement)) document.activeElement.blur();
});
const shrink = () =>
  document.querySelector(".top").classList.toggle("s", scrollY > 60);
addEventListener("scroll", shrink, { passive: true });
shrink();
