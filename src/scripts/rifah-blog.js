/* eslint-disable */
// @ts-nocheck
/* The blog pages: covers that take turns, and the table of contents that
   follows the reader. Everything can be read and opened without this file. */
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* calls `next` every few seconds while `box` is on screen; pointing at one of
   the `areas`, or focus inside the box, holds it still */
const turn = (box, areas, next) => {
  if (calm) return;
  let seen = false,
    over = false,
    focus = false;
  areas.forEach((x) => {
    x.addEventListener("pointerenter", () => (over = true));
    x.addEventListener("pointerleave", () => (over = false));
  });
  box.addEventListener("focusin", () => (focus = true));
  box.addEventListener("focusout", () => (focus = false));
  new IntersectionObserver(([x]) => (seen = x.isIntersecting), {
    threshold: 0.3,
  }).observe(box);
  setInterval(
    () => seen && !over && !focus && !document.hidden && next(),
    4200,
  );
};

/* ---------- the list: a pile of covers ---------- */
const pile = document.querySelector(".pile");
if (pile) {
  const cards = [...pile.children],
    texts = [...document.querySelectorAll(".pile-text > div")],
    n = cards.length;
  let front = 0;
  turn(pile.closest("section"), [pile, texts[0].parentNode], () => {
    const old = cards[front];
    front = (front + 1) % n;
    cards.forEach((c, i) => c.style.setProperty("--i", (i - front + n) % n));
    old.classList.add("away");
    setTimeout(() => old.classList.remove("away"), 450);
    texts.forEach((t, i) => t.classList.toggle("on", i === front));
  });
}

/* ---------- an article: recent blogs ---------- */
const group = document.querySelector(".rcg");
if (group) {
  const covers = [...group.querySelectorAll(".stg a")],
    rows = [...group.querySelectorAll("li")];
  let now = 0;
  const show = (i) => {
    now = i;
    [covers, rows].forEach((set) =>
      set.forEach((x, k) => x.classList.toggle("on", k === i)),
    );
  };
  rows.forEach((row, i) => {
    row.addEventListener("pointerenter", () => show(i));
    row.addEventListener("focusin", () => show(i));
  });
  turn(group, [group], () => show((now + 1) % rows.length));
}

/* ---------- an article: table of contents ---------- */
const toc = document.querySelector(".toc");
if (toc) {
  const wide = matchMedia("(min-width: 1000px)"),
    links = [...toc.querySelectorAll("a")],
    marks = links.map((a) => document.getElementById(a.hash.slice(1)));
  const fold = () => (toc.open = wide.matches);
  fold();
  wide.addEventListener("change", fold);
  let last = null;
  const follow = () => {
    let on = null;
    marks.forEach((m, i) => {
      if (m.getBoundingClientRect().top < 160) on = links[i];
    });
    if (on === last) return;
    last?.removeAttribute("aria-current");
    last = on;
    if (!on) return;
    on.setAttribute("aria-current", "true");
    /* a long list keeps up at once: a smooth scroll here would stop the
       page's own */
    toc.scrollTop = on.offsetTop - toc.clientHeight / 2;
  };
  follow();
  addEventListener("scroll", follow, { passive: true });
  links.forEach((a) =>
    a.addEventListener("click", () => {
      if (!wide.matches) toc.open = false;
    }),
  );
}
