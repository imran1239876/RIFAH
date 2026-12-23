import content from "./content.json" with { type: "json" };
import { ICON, brief, button, esc, hero, type Page } from "./parts.ts";

const p = content.presence;

/** India numbers are written in many ways; dial them all the same way. */
const dial = (phone: string) => {
  const digits = phone.replace(/\D/g, "");
  return digits.startsWith("0")
    ? `+91${digits.slice(1)}`
    : digits.length === 10
      ? `+91${digits}`
      : `+${digits}`;
};

const CHEV =
  '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.500 4l6 6-6 6"/></svg>';

export function presence(): Page {
  const tabs = p.states
    .map(
      (s, i) =>
        `<button type="button" role="tab" id="t-${s.slug}" aria-controls="${s.slug}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ""}>${esc(s.name)}</button>`,
    )
    .join("");
  const panels = p.states
    .map((s, i) => {
      const chapters = [...new Set(s.chapters)];
      return `<article role="tabpanel"${i ? "" : ' class="on"'} id="${s.slug}" aria-labelledby="t-${s.slug}"><div class="si"><img src="/rifah/s_${s.slug.replace("-", "_")}.webp" alt="${esc(s.name)}" width="416" height="263" loading="lazy"><dl><div><dt>${ICON.phone}<span>Phone</span></dt><dd>${s.phone.map((x) => `<a href="tel:${dial(x)}">${esc(x)}</a>`).join(", ")}</dd></div><div><dt>${ICON.mail}<span>Email Id</span></dt><dd><a href="mailto:${esc(s.email)}">${esc(s.email)}</a></dd></div><div><dt>${ICON.pin}<span>Address</span></dt><dd>${esc(s.address)}</dd></div></dl></div><div class="sd"><h3>${esc(s.name)}</h3><p class="cn">${chapters.length} ${chapters.length === 1 ? "chapter" : "chapters"}</p><ul class="chs" tabindex="0" aria-label="Chapters in ${esc(s.name)}">${chapters.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></div></article>`;
    })
    .join("");
  return {
    title: "Our Presence",
    description: brief(p.intro),
    path: "/states",
    body: `${hero({
      title: "Our Presence",
      text: [p.intro],
      acts: button("#states", "Find your state"),
      shape: "india",
    })}
<section class="sc sts w" id="states"><h2 class="sr">States</h2><div class="stw"><div class="stl" role="tablist" aria-label="States">${tabs}</div><div class="stb"><div class="sta"><button type="button" data-go="-1" aria-label="Previous state">${CHEV}<span></span></button><button type="button" data-go="0">All states</button><button type="button" data-go="1" aria-label="Next state"><span></span>${CHEV}</button></div>${panels}</div></div></section>`,
  };
}
