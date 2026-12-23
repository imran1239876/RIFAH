import content from "./content.json" with { type: "json" };
import { ICON, button, esc, hero, type Page } from "./parts.ts";

type Link = [href: string, label: string];
const JOIN: Link = ["/membership-plans", "Get Membership"];
const PLACES: Link = ["/states", "Our Presence"];
const SERVICES: Link = ["/our-services", "Our Services"];
const EVENTS: Link = ["/#events", "Events"];
const STORIES: Link = ["/#stories", "Stories"];
const ASK: Link = ["https://rifah.org/raise-ticket", "Connect Rifah"];

/** Topics, each a list of [question number, photo, where to go next]. */
const TOPICS: { id: string; name: string; items: [number, string, Link][] }[] =
  [
    {
      id: "rifah",
      name: "About RIFAH",
      items: [
        [0, "events/31", ["/about-us", "About us"]],
        [3, "events/33", STORIES],
        [5, "events/consulting", EVENTS],
        [6, "events/20", SERVICES],
        [8, "events/4", EVENTS],
        [4, "support", ASK],
      ],
    },
    {
      id: "membership",
      name: "Membership",
      items: [
        [1, "events/15", JOIN],
        [2, "events/48", JOIN],
        [7, "women", JOIN],
      ],
    },
    {
      id: "chapters",
      name: "Chapters",
      items: [
        [9, "events/14", PLACES],
        [10, "tumkur", PLACES],
        [11, "events/38", PLACES],
        [12, "events/29", PLACES],
        [13, "hall", STORIES],
        [14, "stock", SERVICES],
        [15, "award", JOIN],
        [16, "events/13", PLACES],
      ],
    },
  ];

/** The long name repeats in every question, so it is set softer. */
const soften = (question: string) =>
  esc(question).replace(
    /(the )?Rifah Chamber of Commerce and Industry/,
    "<small>$&</small>",
  );

export function faqs(): Page {
  const list = TOPICS.flatMap((t) =>
    t.items.map(([n, photo, [href, label]]) => {
      const f = content.faqs[n];
      return `<details name="faq" data-topic="${t.id}"><summary><span>${soften(f.q)}</span><i></i></summary><div class="ans"><div class="ap"><img src="/rifah/${photo}.webp" alt="" loading="lazy"></div><div class="at"><h3 aria-hidden="true">${esc(f.q)}</h3><p>${esc(f.a)}</p><a class="go" href="${href}">${label} ${ICON.arrow}</a></div></div></details>`;
    }),
  ).join("");
  return {
    title: "Frequently Asked Questions",
    description:
      "Answers about the Rifah Chamber of Commerce and Industry: membership, benefits, services, and chapters across the states.",
    path: "/faqs",
    body: `${hero({
      title: "Frequently Asked Questions",
      text: [],
      acts: TOPICS.map((t, i) =>
        button(`#${t.id}`, t.name, i ? "l" : "").replace(
          "<a ",
          `<a data-pick="${t.id}" `,
        ),
      ).join(""),
      shape: "question",
    })}
<section class="sc qa w" id="questions"><h2 class="sr">Questions</h2>${TOPICS.map((t) => `<span class="an0" id="${t.id}"></span>`).join("")}<div class="qb"><div class="qt" role="group" aria-label="Topics">${TOPICS.map((t, i) => `<button type="button" data-pick="${t.id}" aria-pressed="${i === 0}">${t.name}<small>${t.items.length}</small></button>`).join("")}</div><label class="qs"><span class="sr">Search the questions</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg><input type="search" placeholder="Search the questions" autocomplete="off"></label></div><div class="qg"><div class="ql">${list}<p class="qn" role="status" hidden></p></div><div class="qd" aria-hidden="true"><b></b><b></b></div></div></section>`,
  };
}
