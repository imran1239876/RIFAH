import content from "./content.json" with { type: "json" };
import {
  ICON,
  brief,
  esc,
  hero,
  peopleRing,
  personCard,
  type Page,
} from "./parts.ts";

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
      visual: peopleRing(g.people),
    })}
<section class="sc ppl w" id="people"><h2 class="sr">${esc(g.title)}</h2><div class="ph4"><nav class="tb4" aria-label="Our Leadership">${tabs}</nav><div class="par"><button type="button" class="r" aria-label="Previous members">${ICON.arrow}</button><button type="button" class="r" aria-label="More members">${ICON.arrow}</button></div></div><ul class="pg n${g.people.length}" tabindex="0" aria-label="${esc(g.title)}">${g.people.map(personCard).join("")}</ul></section>`,
  };
}
