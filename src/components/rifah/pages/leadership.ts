import content from "./content.json" with { type: "json" };
import { brief, esc, hero, portraits, type Page } from "./parts.ts";

export const groups = content.leadership;

/* wide rooms, not small groups: nobody here should be taken for the leaders */
const PHOTOS = [
  { src: "hall", alt: "A full hall at the Trichy chapter meeting" },
  { src: "tumkur", alt: "Members at the Tumkur chapter meeting" },
];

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
      photo: PHOTOS[groups.indexOf(g) % 2],
    })}
<section class="sc ppl w" id="people"><div class="side"><h2>Our Leadership</h2><nav class="tb4" aria-label="Our Leadership">${tabs}</nav></div>${portraits(g.people, g.title)}</section>`,
  };
}
