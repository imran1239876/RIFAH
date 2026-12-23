/** The RIFAH header. `current` is the path of the page being shown. */
const CARET =
  '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.500L6 8l3.5-3.5"/></svg>';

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
  const section = (id: string, label: string) =>
    link(`${home ? "" : "/"}#${id}`, label);
  const group = (items: [string, string][]) => {
    const on = items.some(([href]) => href === path) ? ' class="on"' : "";
    const [first, ...rest] = items as [[string, string], ...[string, string][]];
    return `<div class="dd">${link(first[0], first[1] + CARET, on)}<div class="dm"><div>${rest.map(([href, label]) => link(href, label)).join("")}</div></div></div>`;
  };
  return `<header class="top"><a href="${home ? "#top" : "/"}"><img src="/rifah/logo.png" alt="RIFAH Chamber of Commerce and Industry" width="181" height="60"></a><nav id="n" aria-label="Main">${group(ABOUT)}${group(LEADERSHIP)}${link("/states", "Our Presence", path === "/states" ? ' class="on"' : "")}${group(EVENTS)}${link("/testimonials", "Stories", path === "/testimonials" ? ' class="on"' : "")}${group(SERVICES)}${section("blogs", "Blogs")}<a href="https://rifah.org/user/login">Sign In</a></nav><a class="b" href="${home ? "#plans" : "/membership-plans"}">Get Membership</a><button id="m" aria-expanded="false" aria-controls="n">Menu</button></header>`;
}
