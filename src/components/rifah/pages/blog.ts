/** Blogs: the list and one page for each article. */
import data from "./blog.json" with { type: "json" };
import { brief, button, esc, hero, ICON, type Page } from "./parts.ts";

/**
 * A piece of an article, in reading order:
 * `["p" | "h2" | "quote" | "ol" | "ask" | "who", html]`, where `who` names the
 * person speaking and `ask` is the interviewer, or
 * `["img", file, alt, width, height, words below it?]`.
 */
type Block = (string | number)[];
interface Article {
  slug: string;
  title: string;
  by: string;
  /** ISO day, and the same day as RIFAH writes it. */
  date: string;
  published: string;
  /** Number of the cover picture in /public/rifah/blog. */
  cover: number;
  body: Block[];
}
/** Newest first. */
export const articles = data as Article[];

export const url = (a: Article) => `/blog/${a.slug}`;

/** The first paragraph as plain text, for search engines and feeds. */
export const summary = (a: Article): string => {
  const first = a.body.find(([kind]) => kind === "p")?.[1] ?? a.title;
  return brief(
    String(first)
      .replace(/<[^>]+>/g, "")
      .replace(/&amp;/g, "&"),
  );
};

const cover = (a: Article, sizes: string, eager = false) =>
  `<img src="/rifah/blog/${a.cover}-1200.webp" srcset="/rifah/blog/${a.cover}-640.webp 640w, /rifah/blog/${a.cover}-1200.webp 1200w" sizes="${sizes}" alt="" width="1200" height="750"${eager ? "" : ' loading="lazy"'}>`;
const day = (a: Article) =>
  `<p class="dy">Published on: <time datetime="${a.date}">${a.published}</time></p>`;

const cards = (list: Article[]) =>
  `<ul class="bls">${list
    .map(
      (a) =>
        `<li data-in><a href="${url(a)}"><i data-tilt>${cover(a, "(max-width: 700px) 92vw, 400px")}</i><h3>${esc(a.title)}</h3></a>${day(a)}</li>`,
    )
    .join("")}</ul>`;

/** Covers in a pile; the script moves the front one to the back. */
const pile = (list: Article[]) =>
  `<div class="pile" aria-hidden="true">${list
    .map(
      (a, i) =>
        `<a href="${url(a)}" tabindex="-1" style="--i:${i}">${cover(a, "(max-width: 999px) 88vw, 600px", true)}</a>`,
    )
    .join("")}</div>`;

export function blogs(): Page {
  const latest = articles.slice(0, 5);
  return {
    title: "Blogs",
    description:
      "Articles, interviews and messages from Rifah Chamber of Commerce and Industry.",
    path: "/blog",
    body: `${hero({
      title: "Blogs",
      text: [],
      extra: `<div class="pile-text">${latest
        .map(
          (a, i) =>
            `<div${i ? "" : ' class="on"'}><p class="su">${esc(a.title)}</p>${day(a)}<div class="acts">${button(url(a), "Read more")}</div></div>`,
        )
        .join("")}</div>`,
      visual: pile(latest),
    })}
<section class="bll w"><h2 class="sr">All blogs</h2>${cards(articles)}</section>`,
  };
}

const block = (b: Block): string => {
  const [kind, html] = b;
  if (kind === "img") {
    const [, file, alt, width, height, words] = b;
    return `<figure><img src="/rifah/blog/${file}.webp" alt="${esc(String(alt))}" width="${width}" height="${height}" loading="lazy">${words ? `<figcaption>${words}</figcaption>` : ""}</figure>`;
  }
  if (kind === "quote") return `<blockquote><p>${html}</p></blockquote>`;
  if (kind === "who") return `<p class="wh">${html}:</p>`;
  if (kind === "ask") return `<p class="ak">${html}</p>`;
  return `<${kind}>${html}</${kind}>`;
};

export function blog(slug: string): Page {
  const a = articles.find((x) => x.slug === slug);
  if (!a) throw new Error(`No blog called ${slug}`);
  const others = articles.filter((x) => x !== a).slice(0, 3);
  return {
    title: a.title,
    description: summary(a),
    path: url(a),
    body: `<div class="rd" aria-hidden="true"></div>${hero({
      title: a.title,
      trail: [["/blog", "Blogs"]],
      sub: a.by && `By ${a.by}`,
      text: [],
      extra: day(a),
      visual: `<i class="cv" data-tilt>${cover(a, "(max-width: 999px) 92vw, 680px", true)}</i>`,
    })}
<article class="art">${a.body.map(block).join("")}</article>
<section class="bll w"><div class="bh"><h2>Recent Blogs</h2><a class="go" href="/blog">View All ${ICON.arrow}</a></div>${cards(others)}</section>`,
  };
}
