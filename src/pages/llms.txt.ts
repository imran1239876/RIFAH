import { SITE } from "@/config";
import { articles, summary, url } from "@/components/rifah/pages/blog.ts";
import { groups } from "@/components/rifah/pages/leadership.ts";
import { services } from "@/components/rifah/pages/services.ts";

/**
 * llms.txt — a plain-text/markdown map of the site for AI answer engines.
 * See https://llmstxt.org/. Derived entirely from build-time content, so it's
 * emitted as a static file served from the edge CDN.
 */
export const prerender = true;

export async function GET() {
  const abs = (path: string) => new URL(path, SITE.url).href;

  const keyPages = [
    ["Home", "/"],
    ["About us", "/about-us"],
    ...groups.map((g) => [g.title, `/our-leadership/${g.slug}`] as const),
    ["Our Services", "/our-services"],
    ...services.map((s) => [s.title, `/our-services/${s.slug}`] as const),
    ["Our Presence", "/states"],
    ["Events", "/events"],
    ["Stories", "/testimonials"],
    ["Membership Plans", "/membership-plans"],
    ["FAQ", "/faqs"],
    ["Blogs", "/blog"],
    ["Contact", "/contact"],
  ] as const;

  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    "## Key pages",
    "",
    ...keyPages.map(([label, path]) => `- [${label}](${abs(path)})`),
    "",
    "## Blog posts",
    "",
    ...articles.map((a) => `- [${a.title}](${abs(url(a))}): ${summary(a)}`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
