import content from "./content.json" with { type: "json" };
import {
  ICON,
  brief,
  button,
  esc,
  hero,
  photoRing,
  type Page,
} from "./parts.ts";

export function about(): Page {
  const a = content.about;
  const icons = [ICON.document, ICON.book, ICON.chat];
  const team = "/our-leadership/central-advisory-council";
  return {
    title: "About Us",
    description: brief(a.who),
    path: "/about-us",
    body: `${hero({
      title: "About Us",
      sub: "Who we are?",
      text: [a.who],
      acts: button("/our-services", "View Our Services"),
      visual: photoRing([31, 4, 15, 20, 38, 48, 29, 14]),
    })}
<section class="sc duo w"><article data-in><div class="im"><img src="/rifah/events/31.webp" alt="RIFAH members on stage at a business meet" width="840" height="560" loading="lazy"></div><div><h2>OUR COMPANY</h2>${a.company.map((p) => `<p>${esc(p)}</p>`).join("")}<a class="go" href="/our-services">View Our Services ${ICON.arrow}</a></div></article><article data-in><div class="im"><img src="/rifah/events/4.webp" alt="RIFAH members at a chapter meeting" width="840" height="560" loading="lazy"></div><div><h2>AWESOME TEAM</h2><p>${esc(a.team)}</p><a class="go" href="${team}">Meet Our Team ${ICON.arrow}</a></div></article></section>
<section class="sc hlp w"><h2 data-in>How can we help you today?</h2><p class="lead" data-in>${esc(a.help)}</p><div class="h3">${a.cards.map((c, i) => `<article data-in data-tilt><i>${icons[i]}</i><h3>${esc(c.t)}</h3><p>${esc(c.d)}</p></article>`).join("")}</div></section>
<section class="sc tea w"><div class="tt"><h2 data-in>Meet our amazing team</h2><p class="lead" data-in>${esc(a.meet)}</p><div class="acts" data-in>${button(team, "Meet Our Team", "l")}</div></div><ul class="t3">${a.people.map((p) => `<li data-in data-tilt><span><img src="/rifah/team/${p.img}.webp" alt="${esc(p.name)}" width="440" height="550" loading="lazy"></span><h3>${esc(p.name)}</h3><p>${esc(p.role)}</p></li>`).join("")}</ul></section>`,
  };
}
