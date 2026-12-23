/* eslint-disable */
// @ts-nocheck
/* The pile of covers: every few seconds the front one goes to the back, and
   the title beside it follows. Pointing at it, or focus, holds it still. */
const pile = document.querySelector(".pile");
const texts = [...document.querySelectorAll(".pile-text > div")];
if (pile && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const cards = [...pile.children],
    n = cards.length,
    opening = pile.closest("section");
  let front = 0,
    seen = true,
    held = false;
  const next = () => {
    if (!seen || held || document.hidden) return;
    const old = cards[front];
    front = (front + 1) % n;
    cards.forEach((c, i) => c.style.setProperty("--i", (i - front + n) % n));
    old.classList.add("away");
    setTimeout(() => old.classList.remove("away"), 450);
    texts.forEach((t, i) => t.classList.toggle("on", i === front));
  };
  for (const area of [pile, texts[0].parentNode]) {
    area.addEventListener("pointerenter", () => (held = true));
    area.addEventListener("pointerleave", () => (held = false));
  }
  opening.addEventListener("focusin", () => (held = true));
  opening.addEventListener("focusout", () => (held = false));
  new IntersectionObserver(([x]) => (seen = x.isIntersecting)).observe(pile);
  setInterval(next, 4200);
}
