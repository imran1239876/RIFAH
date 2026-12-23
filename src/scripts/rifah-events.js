/* eslint-disable */
// @ts-nocheck
/* RIFAH events: drops events from "upcoming" once their day has passed, and
   runs the past events search and the calendar from /rifah/events.json. */
const $ = (id) => document.getElementById(id);
const all = (q, e = document) => [...e.querySelectorAll(q)];
const MONTHS =
  "January February March April May June July August September October November December".split(
    " ",
  );
/* today in India, as 2026-12-25 */
const today = new Date(Date.now() + 198e5).toISOString().slice(0, 10);

/* ---------- upcoming ---------- */
all("[data-soon]").forEach((list) => {
  let left = +list.dataset.soon;
  const next = document.querySelector("[data-next]") && nextOne();
  all("li", list).forEach((li) => {
    const show = li.dataset.d >= today && !sameEvent(li, next) && left > 0;
    li.hidden = !show;
    if (show) left--;
  });
});
function nextOne() {
  const list = all("[data-next] .nx");
  const on = list.find((x) => x.dataset.d >= today);
  list.forEach((x) => (x.hidden = x !== on));
  return on;
}
function sameEvent(li, next) {
  return (
    next &&
    li.querySelector("a").getAttribute("href") ===
      next.querySelector("a").getAttribute("href")
  );
}
all("[data-reg]").forEach((el) => {
  if (el.dataset.reg < today) el.remove();
});

/* ---------- the full list ---------- */
const load = () => fetch("/rifah/events.json").then((r) => r.json());
const ARROW =
  '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10h14M11 4l6 6-6 6"/></svg>';
const row = ([d, t, title, place, slug, here]) => {
  const li = document.createElement("li"),
    a = document.createElement("a"),
    h = +t.slice(0, 2);
  a.href = (here ? "/events/" : "https://rifah.org/events/") + slug;
  a.innerHTML = `<time datetime="${d}"><b>${+d.slice(8)}</b><span>${MONTHS[+d.slice(5, 7) - 1].slice(0, 3)}<br>${d.slice(0, 4)}</span></time><strong></strong><small></small>${ARROW}`;
  a.querySelector("strong").textContent = title;
  a.querySelector("small").textContent =
    `${h % 12 || 12}:${t.slice(3)} ${h < 12 ? "AM" : "PM"}${place && `, ${place}`}`;
  li.append(a);
  return li;
};

/* ---------- past events ---------- */
if ($("past"))
  load()
    .then((list) => {
      const cards = all("#pc > li"),
        shown = new Set(
          cards.map((c) => c.querySelector("a").getAttribute("href")),
        ),
        rows = list.filter(
          (e) => e[0] < today && !shown.has(`/events/${e[4]}`),
        ),
        years = all(".pf button");
      let year = "All",
        size = 20;
      const draw = () => {
        const q = $("pq").value.trim().toLowerCase(),
          fits = (y, text) =>
            (year === "All" || y === year) && text.toLowerCase().includes(q);
        const c = cards.filter((x) => {
          const ok = fits(x.dataset.y, x.textContent);
          x.hidden = !ok;
          return ok;
        });
        /* all cards first, so the newest events stay on top */
        c.forEach((x, i) => (x.hidden = i >= size - 8));
        const r = rows.filter((e) => fits(e[0].slice(0, 4), `${e[2]} ${e[3]}`)),
          room = Math.max(0, size - Math.max(8, c.length));
        $("pr").replaceChildren(
          ...r.slice(0, c.length > size - 8 ? 0 : room).map(row),
        );
        const n = c.length + r.length;
        $("pn").textContent = n
          ? `${n} event${n === 1 ? "" : "s"}`
          : "No events found.";
        $("pm").hidden = c.length <= size - 8 && r.length <= room;
      };
      $("pq").addEventListener("input", () => {
        size = 20;
        draw();
      });
      years.forEach((b) =>
        b.addEventListener("click", () => {
          years.forEach((x) => x.setAttribute("aria-pressed", x === b));
          year = b.textContent;
          size = 20;
          draw();
        }),
      );
      $("pm").addEventListener("click", () => {
        size += 24;
        draw();
      });
      draw();
    })
    .catch(() => {});

/* ---------- calendar ---------- */
if ($("cal"))
  load()
    .then((list) => {
      let [y, m] = today.split("-").map(Number),
        day = "";
      const two = (n) => String(n).padStart(2, "0");
      const first = list[list.length - 1][0].slice(0, 7),
        last = list[0][0].slice(0, 7);
      const draw = () => {
        const key = `${y}-${two(m)}`,
          now = list.filter((e) => e[0].startsWith(key)).reverse(),
          lead = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7,
          days = new Date(Date.UTC(y, m, 0)).getUTCDate();
        $("cm").textContent = `${MONTHS[m - 1]} ${y}`;
        $("cp").disabled = key <= first;
        $("cn").disabled = key >= (last > today ? last : today.slice(0, 7));
        const cells = Array.from({ length: lead }, () => {
          const s = document.createElement("span");
          s.className = "off";
          return s;
        });
        for (let d = 1; d <= days; d++) {
          const id = `${key}-${two(d)}`,
            on = now.filter((e) => e[0] === id),
            el = document.createElement(on.length ? "button" : "span");
          el.textContent = d;
          if (on.length) {
            const s = document.createElement("small");
            s.textContent =
              on.length > 1
                ? `${on.length} events`
                : on[0][3].split(",")[0] || "1 event";
            el.append(s);
            el.type = "button";
            el.setAttribute("aria-pressed", id === day);
            el.setAttribute(
              "aria-label",
              `${d} ${MONTHS[m - 1]}, ${on.length} event${on.length > 1 ? "s" : ""}`,
            );
            el.dataset.id = id;
          }
          if (id === today) el.classList.add("now");
          cells.push(el);
        }
        $("cd").replaceChildren(...cells);
        const pick = day ? now.filter((e) => e[0] === day) : now;
        $("ck").textContent =
          `${pick.length} event${pick.length === 1 ? "" : "s"}, ${day ? `${+day.slice(8)} ` : ""}${MONTHS[m - 1]} ${y}`;
        $("ce").replaceChildren(...pick.map(row));
        $("ce").scrollTop = 0;
      };
      const go = (n) => {
        m += n;
        if (m < 1) [m, y] = [12, y - 1];
        if (m > 12) [m, y] = [1, y + 1];
        day = "";
        draw();
      };
      $("cp").addEventListener("click", () => go(-1));
      $("cn").addEventListener("click", () => go(1));
      $("ct").addEventListener("click", () => {
        [y, m] = today.split("-").map(Number);
        day = "";
        draw();
      });
      $("cd").addEventListener("click", (e) => {
        const id = e.target.closest("button")?.dataset.id;
        if (!id) return;
        day = day === id ? "" : id;
        draw();
        $("cd").querySelector(`[data-id="${id}"]`)?.focus();
      });
      draw();
    })
    .catch(() => {});
