import content from "./content.json" with { type: "json" };
import { ICON, brief, button, esc, hero, type Page } from "./parts.ts";

const s = content.services;
const TICKET = "https://rifah.org/raise-ticket";
export const services = s.pages;

const card = (i: number) =>
  `<a href="/our-services/${s.pages[i].slug}" data-in data-tilt><span><img src="/rifah/${s.pages[i].img}.webp" alt="" loading="lazy"></span><div><h3>${esc(s.cards[i].t)}</h3><p>${esc(s.cards[i].d)}</p><i>Go ${ICON.arrow}</i></div></a>`;

export function servicesIndex(): Page {
  return {
    title: "Our Services",
    description: brief(s.intro),
    path: "/our-services",
    body: `${hero({
      title: "Our Services",
      text: [s.intro],
      acts: button("#core", "Our core services"),
      shape: "rise",
    })}
<section class="sc srv" id="core"><div class="w"><h2>Our core services include:</h2><div class="g">${s.pages.map((_, i) => card(i)).join("")}</div></div></section>`,
  };
}

export function service(slug: string): Page {
  const n = s.pages.findIndex((x) => x.slug === slug);
  if (n < 0) throw new Error(`Unknown service: ${slug}`);
  const p = s.pages[n];
  const text = p.body
    .map((b) =>
      Array.isArray(b)
        ? `<ul>${b.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>`
        : `<p>${esc(b)}</p>`,
    )
    .join("");
  const [label, rest] = p.cta;
  return {
    title: p.title,
    description: brief(p.intro),
    path: `/our-services/${slug}`,
    body: `${hero({
      title: p.title,
      trail: [["/our-services", "Our Services"]],
      text: [p.intro],
      shape: p.shape,
    })}
<section class="sc one w"><div class="im" data-in><img src="/rifah/${n ? p.img : "events/consulting"}.webp" alt="" loading="lazy"></div><div class="bo" data-in>${text}<p class="cta"><a class="b" href="${TICKET}">${esc(label)}</a>${rest ? `<span>${esc(rest)}</span>` : ""}</p></div></section>
<section class="oth w"><h2>Our Services</h2><div>${s.pages.map((x, i) => (i === n ? "" : `<a href="/our-services/${x.slug}"><span><img src="/rifah/${x.img}.webp" alt="" loading="lazy"></span><b>${esc(x.title)}</b>${ICON.arrow}</a>`)).join("")}</div></section>`,
  };
}
