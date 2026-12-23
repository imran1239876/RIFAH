import content from "./content.json" with { type: "json" };
import { ICON, brief, button, esc, hero, type Page } from "./parts.ts";

const m = content.membership;

const metal = (name: string) =>
  `<div class="mc"><img src="/rifah/logo.webp" alt="" width="376" height="135"><b>${name}<small>Membership</small></b></div>`;

/** The price for one year of a plan that is paid for several years at once. */
const yearly = (p: { price: string; time: string }) =>
  (
    Number(p.price.replace(/\D/g, "")) / Number(p.time.match(/\d+/)![0])
  ).toLocaleString("en-IN");

export function membership(): Page {
  return {
    title: "Membership Plans",
    description: brief(m.text[0]),
    path: "/membership-plans",
    body: `${hero({
      title: "Membership Plans",
      sub: m.title,
      text: m.text,
      acts: button("#plans", "Take your pick"),
      visual: `<div class="fan" aria-hidden="true">${m.plans.map((p, i) => `<div class="m1" style="--k:${i}">${metal(p.name)}</div>`).join("")}</div>`,
    })}
<section class="sc pls w" id="plans"><h2 data-in>Choose the Perfect Plan</h2><div class="cards tm">${m.plans.map((p) => `<article class="m1" data-in data-tilt>${metal(p.name)}<h3 class="sr">${p.name} Membership</h3><p class="pr">₹${p.price}</p><p class="ye">${esc(p.time)}</p><p class="ye">${esc(p.gst)}</p><p class="yr"><b>₹${yearly(p)}</b> a year + GST</p><a class="b l" href="https://rifah.org/join-us/${p.join}" aria-label="Join Us: ${p.name} Membership">Join Us ${ICON.arrow}</a></article>`).join("")}</div></section>`,
  };
}
