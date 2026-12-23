/** Stories: what RIFAH's members say, each beside their own photo. */
import data from "./stories.json" with { type: "json" };
import { button, esc, hero, type Page } from "./parts.ts";

interface Story {
  id: string;
  name: string;
  firm: string;
  text: string[];
  /** Set when the member did not write in English. */
  lang?: string;
  photo?: boolean;
}
const all = data as Story[];

const FEATURED = ["m-h-s-dabhoiwala", "mufeez-ahamed", "aqueeb"];
const featured = FEATURED.map((id) => all.find((s) => s.id === id)).filter(
  (s) => s !== undefined,
);
const others = all.filter((s) => !FEATURED.includes(s.id));

const initials = (name: string) =>
  name
    .replace(/^(Mr|Mrs|Ms)\.? /, "")
    .split(" ")
    .map((w) => w[0])
    .filter((_, i, a) => !i || i === a.length - 1)
    .join("")
    .toUpperCase();

const photo = (s: Story, eager = false) =>
  s.photo
    ? `<img src="/rifah/stories/${s.id}.webp" alt="${esc(s.name)}" width="480" height="600"${eager ? "" : ' loading="lazy"'}>`
    : `<span aria-hidden="true">${esc(initials(s.name))}</span>`;
const words = (s: Story) =>
  `<blockquote${s.lang ? ` lang="${s.lang}"` : ""}>${s.text.map((t) => `<p>${esc(t)}</p>`).join("")}</blockquote>`;
const who = (s: Story, tag: string) =>
  `<${tag}>${esc(s.name)}</${tag}><p class="fm">${esc(s.firm)}</p>`;

/** Three columns of members that move slowly; the list repeats to loop. */
const wall = () => {
  const people = all.filter((s) => s.photo).slice(0, 24);
  const column = (n: number) => {
    const list = people
      .filter((_, i) => i % 3 === n)
      .map(
        (s) =>
          `<a href="#${s.id}" tabindex="-1"><img src="/rifah/stories/${s.id}.webp" alt="" width="480" height="600"><b>${esc(s.name)}</b></a>`,
      )
      .join("");
    return `<div>${list}${list}</div>`;
  };
  return `<div class="fwl" aria-hidden="true"><div>${[0, 1, 2].map(column).join("")}</div></div>`;
};

export function stories(): Page {
  return {
    title: "Stories of Impact",
    description:
      "What members of Rifah Chamber of Commerce and Industry say about their experience.",
    path: "/testimonials",
    body: `${hero({
      title: "Stories of Impact",
      text: [
        "Our client's success stories speak for themselves. We take pride in delivering exceptional service and solutions that make a difference. Here’s what they have to say about their experience with us.",
      ],
      acts: button("/membership-plans", "Get Membership"),
      visual: wall(),
    })}
<section class="sfs w"><h2 class="sr">Testimonials</h2>${featured
      .map(
        (s) =>
          `<article class="sft" id="${s.id}" data-in><i data-tilt>${photo(s)}</i><div>${words(s)}${who(s, "h3")}</div></article>`,
      )
      .join("")}</section>
<section class="stq w"><ul id="sl">${others.map((s) => `<li id="${s.id}" data-in><i>${photo(s)}</i><div>${who(s, "h3")}${words(s)}</div></li>`).join("")}</ul><button type="button" class="b" id="sm" hidden>Show more</button></section>`,
  };
}
