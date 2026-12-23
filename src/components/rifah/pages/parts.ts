/** Small helpers shared by the RIFAH page templates. */
export interface Page {
  title: string;
  description: string;
  path: string;
  body: string;
}

export interface Person {
  img: string;
  name: string;
  role: string;
}

export const esc = (text: string): string =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Shortens a sentence for the meta description without cutting a word. */
export const brief = (text: string): string =>
  text.length <= 158
    ? text
    : `${text.slice(0, 157).replace(/[\s,.]+\S*$/, "")}…`;

const svg = (d: string, box = 24) =>
  `<svg viewBox="0 0 ${box} ${box}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

export const ICON = {
  arrow: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10h14M11 4l6 6-6 6"/></svg>`,
  document: svg(
    '<path d="M6 3.500h8l4.5 4.500v12.500H6z"/><path d="M14 3.500V8h4.500M9 12.500h6M9 16h4"/>',
  ),
  book: svg(
    '<path d="M12 6.500C10 5 7 4.5 3.5 4.800v13.400C7 18 10 18.5 12 20c2-1.5 5-2 8.5-1.800V4.800C17 4.5 14 5 12 6.500zM12 6.500V20"/>',
  ),
  chat: svg(
    '<path d="M4 5h11v8H9l-3.5 3v-3H4z"/><path d="M18 9h2.500v8H19v3l-3.5-3H11"/>',
  ),
  phone: svg(
    '<path d="M6.5 3.500h3l1.5 4.2-2 1.500a12 12 0 0 0 5.8 5.800l1.5-2 4.2 1.500v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.700a2 2 0 0 1 2-2.200z"/>',
  ),
  mail: svg(
    '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6.200L20.5 7"/>',
  ),
  pin: svg(
    '<path d="M12 21.500s7-6.2 7-11.700a7 7 0 0 0-14 0c0 5.5 7 11.7 7 11.700z"/><circle cx="12" cy="9.8" r="2.6"/>',
  ),
};

export const button = (href: string, label: string, kind = ""): string =>
  `<a class="b${kind && ` ${kind}`}" href="${href}">${label}</a>`;

/** The night opening of every inside page. */
export function hero(o: {
  title: string;
  trail?: [string, string][];
  sub?: string;
  text: string[];
  acts?: string;
  shape?: string;
  visual?: string;
}): string {
  const trail = [["/", "Home"] as [string, string], ...(o.trail ?? [])]
    .map(([href, label]) => `<a href="${href}">${esc(label)}</a>`)
    .join("<i>/</i>");
  return `<section class="sh w"><canvas class="lt" data-shape="${o.shape ?? ""}" aria-hidden="true"></canvas><div class="hx"><nav class="cr" aria-label="Breadcrumb">${trail}<i>/</i><span aria-current="page">${esc(o.title)}</span></nav><h1>${esc(o.title)}</h1>${o.sub ? `<p class="su">${esc(o.sub)}</p>` : ""}${o.text.map((t) => `<p class="lead">${esc(t)}</p>`).join("")}${o.acts ? `<div class="acts">${o.acts}</div>` : ""}</div><div class="sv">${o.visual ?? ""}</div></section>`;
}

/** Photos that turn slowly in a ring; the front one is named below. */
export const peopleRing = (people: Person[]): string =>
  `<div class="ring pp" aria-hidden="true">${people
    .map(
      (p) =>
        `<figure data-n="${esc(p.name)}" data-r="${esc(p.role)}"><img src="/rifah/team/${p.img}.webp" alt="" width="440" height="550" draggable="false"></figure>`,
    )
    .join("")}<p class="rn"><b></b><span></span></p></div>`;

export const photoRing = (ids: number[]): string =>
  `<div class="ring pho" aria-hidden="true">${ids.map((id) => `<figure><img src="/rifah/events/${id}.webp" alt="" width="840" height="560" draggable="false"></figure>`).join("")}</div>`;

/** People, wherever they are shown: one large on the stage, everyone beside it. */
export const spotlight = (people: Person[], label: string): string => {
  const first = people[0];
  const src = (p: Person) => `/rifah/team/${p.img}.webp`;
  return `<div class="spot n${people.length}"><div class="stage" aria-hidden="true"><div class="podium">${people.map((p, i) => `<img${i ? "" : ' class="on"'} src="${src(p)}" alt="" width="440" height="550" loading="lazy" draggable="false">`).join("")}</div><p class="who"><b>${esc(first?.name ?? "")}</b><span>${esc(first?.role ?? "")}</span></p></div><ul class="crew" aria-label="${esc(label)}">${people.map((p, i) => `<li><button type="button" aria-pressed="${i === 0}"><img src="${src(p)}" alt="" width="440" height="550" loading="lazy"><span><b>${esc(p.name)}</b>${p.role ? `<small>${esc(p.role)}</small>` : ""}</span></button></li>`).join("")}</ul></div>`;
};
