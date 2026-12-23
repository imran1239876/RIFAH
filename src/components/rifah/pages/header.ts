/** The RIFAH header. `current` is the path of the page being shown. */
const CARET =
  '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.500L6 8l3.5-3.5"/></svg>';

const icon = (name: string, d: string) =>
  `<svg class="${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const SUN = icon(
  "sun",
  '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.500v2.200M12 19.300v2.200M2.500 12h2.200M19.300 12h2.200M5.300 5.300l1.500 1.500M17.200 17.200l1.500 1.500M5.300 18.700l1.500-1.500M17.200 6.800l1.500-1.500"/>',
);
const MOON = icon(
  "moon",
  '<path d="M20.500 14.300A8.700 8.700 0 0 1 9.700 3.500a8.700 8.700 0 1 0 10.800 10.800z"/>',
);

const ABOUT: [string, string][] = [
  ["/about-us", "About us"],
  ["/membership-plans", "Membership Plans"],
  ["/faqs", "FAQ"],
];

/** There is no overview page, so the heading opens the first group. */
const LEADERSHIP: [string, string][] = [
  ["/our-leadership/board-of-directors", "Our Leadership"],
  ["/our-leadership/board-of-directors", "Board of Directors"],
  ["/our-leadership/central-advisory-council", "Central Advisory Council"],
  ["/our-leadership/state-presidents", "State Presidents"],
  ["/our-leadership/department-heads", "Head of Departments"],
];

const EVENTS: [string, string][] = [
  ["/events", "Events"],
  ["/events/upcoming-events", "Upcoming Events"],
  ["/events/past-events", "Past Events"],
  ["/events/events-calendar", "Calendar Events"],
];

const SERVICES: [string, string][] = [
  ["/our-services", "Our Services"],
  ["/our-services/business-consulting", "Business Consulting"],
  ["/our-services/startup-scaleup", "Start-Up &amp; Scale-Up"],
  ["/our-services/international-business", "International Business"],
  ["/our-services/finance-taxation", "Finance &amp; Taxation"],
];

export function header(current = "/"): string {
  const path = current.replace(/\/$/, "") || "/";
  const home = path === "/";
  const link = (href: string, label: string, extra = "") =>
    `<a href="${href}"${href === path ? ' aria-current="page"' : ""}${extra}>${label}</a>`;
  /* On phones the heading is a button that opens its list, so the list starts
     with the heading's own page (class "ov"), unless the list already has it. */
  const group = (items: [string, string][]) => {
    const here = items.some(([href]) => href === path);
    const [first, ...rest] = items as [[string, string], ...[string, string][]];
    const own = rest.some(([href]) => href === first[0])
      ? ""
      : link(first[0], first[1], ' class="ov"');
    return `<div class="dd${here ? " cur" : ""}">${link(first[0], first[1] + CARET, here ? ' class="on"' : "")}<button class="dh" type="button" aria-expanded="false">${first[1]}${CARET}</button><div class="dm"><div>${own}${rest.map(([href, label]) => link(href, label)).join("")}</div></div></div>`;
  };
  const plans = home ? "#plans" : "/membership-plans";
  const logo = (file: string, extra: string) =>
    `<img${extra} src="/rifah/${file}.webp" alt="RIFAH Chamber of Commerce and Industry" width="376" height="135">`;
  return `<header class="top"><a href="${home ? "#top" : "/"}">${logo("logo", "")}${logo("logo-dark", ' class="dk" loading="lazy"')}</a><nav id="n" aria-label="Main">${group(ABOUT)}${group(LEADERSHIP)}${link("/states", "Our Presence", path === "/states" ? ' class="on"' : "")}${group(EVENTS)}${link("/testimonials", "Stories", path === "/testimonials" ? ' class="on"' : "")}${group(SERVICES)}${link("/blog", "Blogs", path.startsWith("/blog") ? ' class="on"' : "")}<a class="in" href="https://rifah.org/user/login">Sign In</a><div class="mf"><a class="b" href="${plans}">Get Membership</a><a class="b l" href="https://rifah.org/user/login">Sign In</a></div></nav><button class="th" id="th" type="button" aria-label="Switch to the dark version" title="Light or dark">${SUN}${MOON}</button><a class="b" href="${plans}">Get Membership</a><button id="m" type="button" aria-label="Menu" aria-expanded="false" aria-controls="n"><i></i><i></i><i></i></button></header>`;
}
