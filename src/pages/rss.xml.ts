import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { articles, summary, url } from "@/components/rifah/pages/blog.ts";
import { SITE } from "@/config";

// Derived entirely from build-time content — emit a static file served from
// the edge CDN, not an on-demand Worker route.
export const prerender = true;

export async function GET(context: APIContext) {
  return rss({
    title: `${SITE.name} Blog`,
    description: SITE.description,
    site: context.site!,
    items: articles.map((a) => ({
      title: a.title,
      description: summary(a),
      pubDate: new Date(a.date),
      link: url(a),
    })),
  });
}
