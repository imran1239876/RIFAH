/** Events: the overview, upcoming, past, calendar and one page per event. */
import data from "./events.json" with { type: "json" };
import { ICON, brief, button, esc, hero, type Page } from "./parts.ts";

type Pic = [name: string, width: number, height: number];
interface Event {
  slug: string;
  title: string;
  /** Day and start time in India, as 2026-12-25 and 07:00. */
  d: string;
  t: string;
  venue: string;
  state: string;
  chapter: string;
  fees: string[];
  img: Pic | null;
  body: string;
  reg: string | null;
  sponsor?: string;
  gallery?: string;
}

export const events = data as unknown as Event[];
/* an event with a way to register had not taken place when it was copied */
const upcoming = events.filter((e) => e.reg);
const past = events.filter((e) => !e.reg);

const MONTHS =
  "January February March April May June July August September October November December".split(
    " ",
  );
const DAYS = "Sunday Monday Tuesday Wednesday Thursday Friday Saturday".split(
  " ",
);
const parts = (e: Event) => {
  const [y, m, d] = e.d.split("-").map(Number);
  return {
    y,
    d,
    month: MONTHS[m - 1],
    day: DAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()],
  };
};
const time = (t: string) => {
  const [h, m] = t.split(":");
  return `${+h % 12 || 12}:${m} ${+h < 12 ? "AM" : "PM"}`;
};
const place = (e: Event) =>
  [...new Set([e.chapter, e.state])].filter(Boolean).join(", ");
const stamp = (e: Event) => {
  const p = parts(e);
  return `<time datetime="${e.d}T${e.t}+05:30"><b>${p.d}</b><span>${p.month.slice(0, 3)}<br>${p.y}</span></time>`;
};
const picture = (e: Event, eager = false) =>
  e.img
    ? `<img src="/rifah/ev/${e.img[0]}.webp" alt="" width="${e.img[1]}" height="${e.img[2]}"${eager ? "" : ' loading="lazy"'}>`
    : `<em>${esc(e.chapter || e.state)}</em>`;

const card = (e: Event) =>
  `<li data-d="${e.d}" data-y="${e.d.slice(0, 4)}" data-in><a href="/events/${e.slug}"><i data-tilt>${picture(e)}</i><span class="vt">${stamp(e)}<span><h3>${esc(e.title)}</h3><p>${time(e.t)}${place(e) && `, ${esc(place(e))}`}</p></span></span></a></li>`;

const TABS: [string, string][] = [
  ["/events/upcoming-events", "Upcoming Events"],
  ["/events/past-events", "Past Events"],
  ["/events/events-calendar", "Calendar Events"],
];
const tabs = (path: string) =>
  `<nav class="lead4 w" aria-label="Events"><div>${TABS.map(([href, label]) => `<a href="${href}"${href === path ? ' aria-current="page"' : ""}>${label.replace(" Events", "<span> Events</span>")}</a>`).join("")}</div></nav>`;

const nextUp = () =>
  upcoming
    .map(
      (e, i) =>
        `<article class="nx" data-d="${e.d}"${i ? " hidden" : ""}><a class="np" href="/events/${e.slug}" tabindex="-1" aria-hidden="true" data-tilt>${picture(e, !i)}</a><div>${stamp(e)}<h2>${esc(e.title)}</h2><p>${parts(e).day}, ${time(e.t)}<br>${esc(e.venue)}${place(e) && `<br>${esc(place(e))}`}</p><div class="acts">${button(e.reg ?? "", "Register Now")}${button(`/events/${e.slug}`, "Event details", "k")}</div></div></article>`,
    )
    .join("");

export function eventsIndex(): Page {
  return {
    title: "Events",
    description:
      "Upcoming and past events of Rifah Chamber of Commerce and Industry.",
    path: "/events",
    body: `${hero({ title: "Events", text: [], short: true })}
${tabs("/events")}
<section class="evs w" data-next>${nextUp()}</section>
<section class="evs w"><div class="eh"><h2>Upcoming Events</h2><a href="/events/upcoming-events">View All ${ICON.arrow}</a></div><ul class="vgs" data-soon="3">${upcoming.map(card).join("")}</ul></section>
<section class="evs w"><div class="eh"><h2>Past Events</h2><a href="/events/past-events">View All ${ICON.arrow}</a></div><ul class="vgs two">${past
      .filter((e) => e.img)
      .slice(0, 6)
      .map(card)
      .join("")}</ul></section>`,
  };
}

export function upcomingEvents(): Page {
  return {
    title: "Upcoming Events",
    description:
      "Upcoming events of Rifah Chamber of Commerce and Industry across India.",
    path: "/events/upcoming-events",
    body: `${hero({ title: "Upcoming Events", trail: [["/events", "Events"]], text: [], short: true })}
${tabs("/events/upcoming-events")}
<section class="evs w" data-next>${nextUp()}</section>
<section class="evs w"><h2 class="sr">All upcoming events</h2><ul class="vgs" data-soon="99">${upcoming.map(card).join("")}</ul></section>`,
  };
}

export function pastEvents(): Page {
  const years = [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019];
  return {
    title: "Past Events",
    description:
      "Past events of Rifah Chamber of Commerce and Industry since 2019.",
    path: "/events/past-events",
    body: `${hero({ title: "Past Events", trail: [["/events", "Events"]], text: [], short: true })}
${tabs("/events/past-events")}
<section class="evs w" id="past"><h2 class="sr">All past events</h2><div class="pf"><label>Search Event by Name<input type="search" id="pq" placeholder="Enter name to search" autocomplete="off"></label><div role="group" aria-label="Filter by Year"><button type="button" aria-pressed="true">All</button>${years.map((y) => `<button type="button" aria-pressed="false">${y}</button>`).join("")}</div></div><p class="pn" id="pn" role="status"></p><ul class="vgs" id="pc">${past.map(card).join("")}</ul><ul class="rws" id="pr"></ul><button type="button" class="b" id="pm" hidden>Show more</button></section>`,
  };
}

export function eventsCalendar(): Page {
  return {
    title: "Calendar Events",
    description:
      "Calendar of the events of Rifah Chamber of Commerce and Industry.",
    path: "/events/events-calendar",
    body: `${hero({ title: "Calendar Events", trail: [["/events", "Events"]], text: [], short: true })}
${tabs("/events/events-calendar")}
<section class="evs w" id="cal"><div class="cg"><div class="ch"><h2 id="cm" aria-live="polite"></h2><button type="button" id="ct">Today</button><button type="button" id="cp" aria-label="Previous month">${ICON.arrow}</button><button type="button" id="cn" aria-label="Next month">${ICON.arrow}</button></div><div class="cw" aria-hidden="true">${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => `<span>${d}</span>`).join("")}</div><div class="cd" id="cd"></div></div><div class="cl"><h3 id="ck"></h3><ul class="rws" id="ce"></ul></div><noscript><p>The calendar needs JavaScript. See <a href="/events/upcoming-events">Upcoming Events</a> and <a href="/events/past-events">Past Events</a>.</p></noscript></section>`,
  };
}

const text = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();

export function event(slug: string): Page {
  const e = events.find((x) => x.slug === slug);
  if (!e) throw new Error(`Unknown event: ${slug}`);
  const p = parts(e);
  const facts: [string, string][] = [
    ["Date &amp; Time", `${p.day}, ${p.d} ${p.month} ${p.y}, ${time(e.t)}`],
    ["Venue", esc(e.venue)],
    [e.chapter ? "Chapter" : "State", esc(place(e))],
    ["Members' Fees", `₹${esc(e.fees[0])}`],
    ["Non-Members' Fees", `₹${esc(e.fees[1])}`],
  ];
  if (e.sponsor) facts.push(["Sponsor(s)", esc(e.sponsor)]);
  const acts = [
    e.reg &&
      `<span data-reg="${e.d}">${button(e.reg, `Register Now ${ICON.arrow}`)}</span>`,
    e.gallery && button(e.gallery, "Event Gallery", "l"),
  ]
    .filter(Boolean)
    .join("");
  const others = upcoming.filter((x) => x !== e);
  return {
    title: e.title,
    description: brief(
      text(e.body) || `${e.title}, ${p.d} ${p.month} ${p.y}, ${e.venue}`,
    ),
    path: `/events/${slug}`,
    body: `${hero({
      title: e.title,
      trail: [["/events", "Events"], e.reg ? TABS[0] : TABS[1]],
      text: [],
      extra: `<dl class="fct">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`,
      acts,
      visual: `<div class="po${e.img ? "" : " no"}${e.title.length > 48 ? " lg" : ""}" data-tilt>${picture(e, true).replace('alt=""', `alt="${esc(e.title)}"`)}</div>`,
    })}
${e.body ? `<section class="evb w"><div class="bo tx"><h2>Description</h2>${e.body}</div><aside><h2>Upcoming Events</h2><ul class="mini" data-soon="4">${others.map((x) => `<li data-d="${x.d}"><a href="/events/${x.slug}">${stamp(x)}<span>${esc(x.title)}<small>${esc(place(x))}</small></span></a></li>`).join("")}</ul></aside></section>` : `<section class="evs w"><div class="eh"><h2>Upcoming Events</h2><a href="/events/upcoming-events">View All ${ICON.arrow}</a></div><ul class="vgs" data-soon="3">${others.map(card).join("")}</ul></section>`}`,
  };
}
