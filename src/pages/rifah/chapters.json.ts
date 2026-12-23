/** Contact details and coming events for the homepage map, read when a city is opened. */
import contacts from "@/components/rifah/pages/chapters.json";
import { events } from "@/components/rifah/pages/events.ts";

export function GET() {
  return Response.json({
    contacts,
    events: events.map(({ slug, title, d, t, venue, state, chapter }) => ({
      slug,
      title,
      d,
      t,
      venue,
      state,
      chapter,
    })),
  });
}
