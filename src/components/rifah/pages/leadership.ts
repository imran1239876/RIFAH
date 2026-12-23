import content from "./content.json" with { type: "json" };
import { brief, esc, hero, portraits, type Page } from "./parts.ts";

export const groups = content.leadership;

export function leadership(slug: string): Page {
  const g = groups.find((x) => x.slug === slug);
  if (!g) throw new Error(`Unknown leadership group: ${slug}`);
  const tabs = groups
    .map(
      (x) =>
        `<a href="/our-leadership/${x.slug}"${x === g ? ' aria-current="page"' : ""}>${esc(x.title)}</a>`,
    )
    .join("");
  return {
    title: g.title,
    description: brief(
      g.text.join(" ") ||
        `${g.title} of Rifah Chamber of Commerce and Industry.`,
    ),
    path: `/our-leadership/${slug}`,
    body: `${hero({
      title: g.title,
      sub: g.heading,
      text: g.text,
      short: true,
    })}
<nav class="lead4 w" aria-label="Our Leadership"><div>${tabs}</div></nav>
<section class="sc ppl w" id="people"><h2 class="sr">${esc(g.title)}</h2>${portraits(g.people, g.title)}</section>`,
  };
}
