/* eslint-disable */
// @ts-nocheck
/* RIFAH stories: shows the list in steps, folds long stories, and opens the
   right story from the wall of faces. Without this file every story shows. */
const list = [...document.querySelectorAll("#sl > li")];
const more = document.getElementById("sm");
const STEP = 12;
let shown = STEP;

const fold = () =>
  list.forEach((li) => {
    const q = li.querySelector("blockquote");
    if (li.hidden || q.dataset.done) return;
    q.classList.add("cut");
    if (q.scrollHeight <= q.clientHeight + 30) {
      q.classList.remove("cut");
      q.dataset.done = 1;
      return;
    }
    q.dataset.done = 1;
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = "Read full story";
    b.setAttribute("aria-expanded", "false");
    b.setAttribute(
      "aria-label",
      `Read full story of ${li.querySelector("h3").textContent}`,
    );
    b.addEventListener("click", () => {
      const cut = q.classList.toggle("cut");
      b.textContent = cut ? "Read full story" : "Show less";
      b.setAttribute("aria-expanded", !cut);
      b.setAttribute(
        "aria-label",
        `${b.textContent} of ${li.querySelector("h3").textContent}`,
      );
    });
    q.after(b);
  });
const draw = () => {
  list.forEach((li, i) => (li.hidden = i >= shown));
  more.hidden = shown >= list.length;
  fold();
};
more.addEventListener("click", () => {
  const first = list[shown];
  shown += STEP;
  draw();
  first.classList.remove("wait");
  first.tabIndex = -1;
  first.focus({ preventScroll: true });
});
const open = () => {
  const el = document.getElementById(location.hash.slice(1));
  const i = list.indexOf(el);
  if (i < 0) return;
  while (shown <= i) shown += STEP;
  draw();
  el.scrollIntoView();
};
/* the story must be on the page before the browser jumps to it */
document.querySelector(".fwl")?.addEventListener("click", (e) => {
  const id = e.target.closest("a")?.hash.slice(1);
  const i = list.findIndex((li) => li.id === id);
  if (i < 0) return;
  while (shown <= i) shown += STEP;
  draw();
});
addEventListener("hashchange", open);
draw();
if (location.hash) open();
