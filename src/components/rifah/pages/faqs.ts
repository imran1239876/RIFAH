import content from "./content.json" with { type: "json" };
import { button, esc, hero, type Page } from "./parts.ts";

const half = Math.ceil(content.faqs.length / 2);
const column = (from: number, to: number) =>
  `<div>${content.faqs
    .slice(from, to)
    .map(
      (f) =>
        `<details name="faq"><summary>${esc(f.q)}<i></i></summary><p>${esc(f.a)}</p></details>`,
    )
    .join("")}</div>`;

export function faqs(): Page {
  return {
    title: "Frequently Asked Questions",
    description:
      "Answers about the Rifah Chamber of Commerce and Industry: membership, benefits, services, and chapters across the states.",
    path: "/faqs",
    body: `${hero({
      title: "Frequently Asked Questions",
      text: [],
      acts: button("#questions", "See the questions"),
      shape: "question",
    })}
<section class="sc fq2 w" id="questions"><h2 class="sr">Questions</h2><div class="fc2">${column(0, half)}${column(half, content.faqs.length)}</div></section>`,
  };
}
