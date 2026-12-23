/* eslint-disable */
// @ts-nocheck
/* RIFAH inside pages: the 3D dot shapes, turning photos, card tilt, state
   tabs and scroll arrivals. Everything stays readable without this file. */
import { INDIA } from "./rifah-india.js";

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const all = (q, e = document) => [...e.querySelectorAll(q)];
document.documentElement.classList.add("js");

/* ---------- arrivals ---------- */
if (!calm) {
  const seen = new IntersectionObserver(
    (list) =>
      list.forEach((x) => {
        if (!x.isIntersecting) return;
        x.target.classList.remove("wait");
        seen.unobserve(x.target);
      }),
    { rootMargin: "0px 0px -8% 0px" },
  );
  all("[data-in]").forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.style.setProperty("--d", [...el.parentNode.children].indexOf(el) % 8);
    el.classList.add("wait");
    seen.observe(el);
  });
}

/* ---------- tilt ---------- */
if (!calm && matchMedia("(hover:hover)").matches)
  all("[data-tilt]").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const b = el.getBoundingClientRect();
      el.style.setProperty("--rx", ((e.clientX - b.left) / b.width - 0.5) * 9);
      el.style.setProperty("--ry", (0.5 - (e.clientY - b.top) / b.height) * 9);
    });
    el.addEventListener("pointerleave", () => {
      el.style.setProperty("--rx", 0);
      el.style.setProperty("--ry", 0);
    });
  });

/* ---------- photos that turn, resting on one at a time ---------- */
all(".ring").forEach((ring) => {
  const figs = all("figure", ring),
    n = figs.length,
    name = ring.querySelector(".rn"),
    wide = ring.classList.contains("pho") ? 0.98 : 1.12;
  let pos = 0,
    goal = 0,
    rest = 0,
    hold = false,
    wish = null,
    settle = () => {},
    shown = -1,
    last = 0,
    live = true,
    frame = 0;
  const draw = () => {
    const R = figs[0].offsetWidth * wide;
    figs.forEach((f, i) => {
      let d = (((i - pos) % n) + n) % n;
      if (d > n / 2) d -= n;
      const s = Math.abs(d),
        a = Math.max(-1.5, Math.min(1.5, d * 0.52));
      f.style.transform = `translate3d(${Math.sin(a) * R}px,0,${(Math.cos(a) - 1) * R * 1.5}px) rotateY(${a * 30}deg)`;
      f.style.opacity = Math.max(0, Math.min(1, 3 - s));
      f.style.visibility = s > 2.98 ? "hidden" : "";
      f.style.zIndex = 20 - Math.round(s * 4);
      f.style.filter = `brightness(${1 - Math.min(s, 3) * 0.2})`;
    });
    const k = ((Math.round(pos) % n) + n) % n;
    if (name && k !== shown) {
      shown = k;
      name.children[0].textContent = figs[k].dataset.n;
      name.children[1].textContent = figs[k].dataset.r;
    }
  };
  const step = (t) => {
    const dt = Math.min(50, t - last);
    last = t;
    settle();
    if (!hold && (rest += dt) > 2200) {
      goal++;
      rest = 0;
    }
    if (Math.abs(goal - pos) > 0.0005) {
      pos += (goal - pos) * (1 - Math.exp(-dt / (hold ? 60 : 190)));
      draw();
    }
    frame = live ? requestAnimationFrame(step) : 0;
  };
  draw();
  addEventListener("resize", draw);
  /* bring one photo to the front by the shortest way round */
  const front = (fig) => {
    const i = figs.indexOf(fig);
    if (i < 0) return;
    let d = (((i - Math.round(goal)) % n) + n) % n;
    if (d > n / 2) d -= n;
    if (!d) return;
    goal = Math.round(goal) + d;
    rest = 0;
    if (calm) {
      pos = goal;
      draw();
    }
  };
  settle = () => {
    if (!wish || hold || Math.abs(goal - pos) > 0.08) return;
    const el = document.elementFromPoint(...wish);
    wish = null;
    if (el && ring.contains(el)) front(el.closest("figure"));
  };
  let x0 = 0,
    g0 = 0,
    moved = false,
    hit = null;
  ring.addEventListener("pointerdown", (e) => {
    hold = true;
    moved = false;
    hit = e.target.closest("figure");
    x0 = e.clientX;
    g0 = goal;
    ring.setPointerCapture(e.pointerId);
  });
  ring.addEventListener("pointermove", (e) => {
    if (!hold) {
      /* hovering a side photo brings it forward; mid-turn, it waits its turn */
      if (e.pointerType === "mouse") {
        wish = [e.clientX, e.clientY];
        if (calm) settle();
      }
      return;
    }
    if (Math.abs(e.clientX - x0) > 6) moved = true;
    if (!moved) return;
    goal = g0 - (e.clientX - x0) / (figs[0].offsetWidth * 0.6);
    if (calm) {
      pos = goal;
      draw();
    }
  });
  const drop = () => {
    if (!hold) return;
    hold = false;
    goal = Math.round(goal);
    rest = 0;
    if (!moved) front(hit);
    if (calm) {
      pos = goal;
      draw();
    }
  };
  ring.addEventListener("pointerup", drop);
  ring.addEventListener("pointercancel", drop);
  if (!calm)
    new IntersectionObserver(([x]) => {
      live = x.isIntersecting;
      if (live && !frame) {
        last = performance.now();
        frame = requestAnimationFrame(step);
      }
    }).observe(ring);
});

/* ---------- shapes made of light ---------- */
const inside = (u, v) => {
  let c = false;
  for (let i = 0, j = INDIA.length - 2; i < INDIA.length; j = i, i += 2)
    if (
      INDIA[i + 1] > v != INDIA[j + 1] > v &&
      u <
        ((INDIA[j] - INDIA[i]) * (v - INDIA[i + 1])) /
          (INDIA[j + 1] - INDIA[i + 1]) +
          INDIA[i]
    )
      c = !c;
  return c;
};
const ringOf = (n, r, y, z = 0) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return [Math.cos(a) * r, y, Math.sin(a) * r + z];
  });
/* each shape is a list of [x, y, z, hot] inside a box from -1 to 1 */
const SHAPES = {
  india() {
    const o = [];
    for (let r = 0, v = 8; v < 37.2; v += 0.62, r++)
      for (let u = 68 + (r % 2) * 0.34; u < 98; u += 0.68)
        if (inside(u, v))
          for (const z of [0, -0.09])
            o.push([(u - 81.5) / 14.5, (v - 22.6) / 14.5, z, 0]);
    return o;
  },
  globe() {
    const o = [];
    for (let i = 0; i < 900; i++) {
      const y = 1 - (i / 899) * 2,
        r = Math.sqrt(1 - y * y),
        a = i * 2.39996;
      o.push([Math.cos(a) * r * 0.92, y * 0.92, Math.sin(a) * r * 0.92, 0]);
    }
    for (const [t, s] of [
      [0.5, 1.04],
      [-0.7, 1.12],
    ])
      for (const [x, , z] of ringOf(110, s, 0))
        o.push([x, z * Math.sin(t), z * Math.cos(t), 1]);
    return o;
  },
  coin() {
    const o = [];
    for (let c = 0; c < 3; c++) {
      const n = [9, 6, 3][c],
        cx = [-0.52, 0.12, 0.7][c];
      for (let k = 0; k < n; k++)
        o.push(
          ...ringOf(46, 0.29, -0.8 + k * 0.17, 0).map(([x, y, z]) => [
            x + cx,
            y,
            z,
            k === n - 1 ? 1 : 0,
          ]),
        );
      for (const r of [0.08, 0.16, 0.23])
        o.push(
          ...ringOf(Math.round(r * 130), r, -0.8 + (n - 1) * 0.17).map(
            ([x, y, z]) => [x + cx, y, z, 1],
          ),
        );
    }
    return o;
  },
  rise() {
    const o = [];
    for (let b = 0; b < 5; b++) {
      const h = 0.34 + b * 0.36,
        x = -0.82 + b * 0.41;
      for (let y = 0; y <= h; y += 0.075)
        for (let i = 0; i < 5; i++)
          for (let j = 0; j < 5; j++)
            if (i % 4 === 0 || j % 4 === 0 || y + 0.075 > h)
              o.push([
                x + (i - 2) * 0.062,
                y - 0.9,
                (j - 2) * 0.062,
                y + 0.075 > h ? 1 : 0,
              ]);
    }
    return o;
  },
  bulb() {
    const o = [];
    for (let i = 0; i < 620; i++) {
      const y = 1 - (i / 619) * 1.72,
        r = Math.sqrt(Math.max(0, 1 - y * y)),
        a = i * 2.39996;
      o.push([
        Math.cos(a) * r * 0.66,
        y * 0.66 + 0.28,
        Math.sin(a) * r * 0.66,
        0,
      ]);
    }
    for (let k = 0; k < 5; k++)
      o.push(
        ...ringOf(42, 0.32 - (k > 3 ? 0.1 : 0), -0.36 - k * 0.1).map((p) => [
          ...p,
          0,
        ]),
      );
    for (let i = 0; i < 90; i++) {
      const t = i / 89;
      o.push([
        (t - 0.5) * 0.46,
        0.22 + Math.abs(((t * 3) % 1) - 0.5) * 0.34,
        0,
        1,
      ]);
    }
    return o;
  },
  question() {
    const o = [];
    const tube = (x, y, nx, ny, hot = 0) => {
      for (let k = 0; k < 9; k++) {
        const a = (k / 9) * Math.PI * 2;
        o.push([
          x + nx * Math.cos(a) * 0.12,
          y + ny * Math.cos(a) * 0.12,
          Math.sin(a) * 0.12,
          hot,
        ]);
      }
    };
    for (let i = 0; i <= 46; i++) {
      const a = Math.PI * (1.05 - (i / 46) * 1.42);
      tube(
        Math.cos(a) * 0.44,
        0.42 + Math.sin(a) * 0.44,
        Math.cos(a),
        Math.sin(a),
      );
    }
    const ex = Math.cos(-0.37 * Math.PI) * 0.44,
      ey = 0.42 + Math.sin(-0.37 * Math.PI) * 0.44;
    for (let i = 1; i <= 13; i++) {
      const t = i / 13;
      tube(ex * (1 - t) ** 2, ey - t * 0.42, 1, 0);
    }
    for (let i = 0; i < 130; i++) {
      const y = 1 - (i / 129) * 2,
        r = Math.sqrt(1 - y * y),
        a = i * 2.39996;
      o.push([
        Math.cos(a) * r * 0.14,
        y * 0.14 - 0.74,
        Math.sin(a) * r * 0.14,
        1,
      ]);
    }
    return o;
  },
};
all(".lt").forEach((cv) => {
  const c = cv.getContext("2d"),
    make = SHAPES[cv.dataset.shape],
    dots = make ? make() : [],
    from = dots.map(() => [
      (Math.random() - 0.5) * 5,
      (Math.random() - 0.5) * 4,
      (Math.random() - 0.5) * 4,
    ]),
    flat = cv.dataset.shape === "india";
  let W = 0,
    H = 0,
    mx = 0,
    my = 0,
    ax = 0,
    ay = 0,
    frame = 0,
    live = true,
    born = performance.now();
  const size = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = cv.clientWidth;
    H = cv.clientHeight;
    cv.width = W * d;
    cv.height = H * d;
    c.setTransform(d, 0, 0, d, 0, 0);
  };
  const draw = (t) => {
    c.clearRect(0, 0, W, H);
    const s = t / 1000,
      grow = calm ? 1 : 1 - Math.pow(1 - Math.min(1, (t - born) / 1700), 4);
    /* a quiet floor of light under every opening */
    for (let j = 0; j < 13; j++) {
      const z = 1 + j * 0.34;
      for (let i = -22; i <= 22; i++) {
        const y =
            Math.sin(i * 0.42 + s * 0.7) * 0.07 +
            Math.sin(j * 0.8 - s * 0.5) * 0.06,
          px = W / 2 + ((i * 0.16 + ax * 0.08) / z) * W * 0.62,
          py = H * 0.7 + ((0.62 + y) / z) * H * 0.52;
        if (px < 0 || px > W || py > H) continue;
        c.fillStyle = `rgba(76,176,255,${0.75 / z})`;
        c.fillRect(px, py, 3 / z + 0.6, 3 / z + 0.6);
      }
    }
    if (dots.length) {
      ax += (mx - ax) * 0.05;
      ay += (my - ay) * 0.05;
      const small = W < 1000,
        R = small
          ? Math.min(W * 0.38, H * 0.17)
          : Math.min(W * 0.21, H * (flat ? 0.38 : 0.36)),
        cx = small ? W / 2 : W * 0.735,
        cy = small ? H * 0.8 : H * (flat ? 0.6 : 0.56),
        turn = (flat ? Math.sin(s * 0.5) * 0.42 : s * 0.28) + ax * 0.5,
        tip = (flat ? -0.22 : 0.26) + ay * 0.25,
        a = Math.cos(turn),
        b = Math.sin(turn),
        p = Math.cos(tip),
        q = Math.sin(tip);
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i],
          f = from[i],
          x = f[0] + (d[0] - f[0]) * grow,
          y = f[1] + (d[1] - f[1]) * grow,
          z = f[2] + (d[2] - f[2]) * grow,
          x1 = x * a + z * b,
          z1 = z * a - x * b,
          y1 = y * p + z1 * q,
          z2 = z1 * p - y * q,
          k = 3.2 / (3.2 - z2),
          r = (d[3] ? 3.4 : 2.8) * k * (small ? 0.75 : 1),
          o = Math.max(0.24, Math.min(1, 0.78 + z2 * 0.5)) * grow;
        c.fillStyle = d[3] ? `rgba(255,184,77,${o})` : `rgba(120,200,255,${o})`;
        c.fillRect(cx + x1 * R * k - r / 2, cy - y1 * R * k - r / 2, r, r);
      }
    }
  };
  const loop = (t) => {
    draw(t);
    frame = live ? requestAnimationFrame(loop) : 0;
  };
  size();
  addEventListener("resize", () => {
    size();
    calm && draw(0);
  });
  if (calm) return draw(0);
  addEventListener(
    "pointermove",
    (e) => {
      mx = (e.clientX / innerWidth - 0.5) * 2;
      my = (e.clientY / innerHeight - 0.5) * 2;
    },
    { passive: true },
  );
  new IntersectionObserver(([x]) => {
    live = x.isIntersecting;
    if (live && !frame) frame = requestAnimationFrame(loop);
  }).observe(cv);
});

/* ---------- states ---------- */
const tabs = all('.stl [role="tab"]');
if (tabs.length) {
  const pick = (tab, focus) => {
    tabs.forEach((x) => {
      const on = x === tab;
      x.setAttribute("aria-selected", on);
      x.tabIndex = on ? 0 : -1;
      document
        .getElementById(x.getAttribute("aria-controls"))
        .classList.toggle("on", on);
    });
    if (focus) tab.focus();
    const list = tab.parentNode;
    if (list.scrollWidth > list.clientWidth)
      list.scrollTo({
        left: tab.offsetLeft - list.clientWidth / 2 + tab.offsetWidth / 2,
        behavior: calm ? "auto" : "smooth",
      });
  };
  const fromHash = () =>
    tabs.find((x) => "#" + x.getAttribute("aria-controls") === location.hash);
  tabs.forEach((x, i) => {
    x.onclick = () => pick(x);
    x.onkeydown = (e) => {
      const go = { ArrowDown: 2, ArrowUp: -2, ArrowRight: 1, ArrowLeft: -1 }[
          e.key
        ],
        to =
          e.key === "Home"
            ? 0
            : e.key === "End"
              ? tabs.length - 1
              : go && (i + go + tabs.length) % tabs.length;
      if (to === undefined) return;
      e.preventDefault();
      pick(tabs[to], true);
    };
  });
  pick(fromHash() || tabs[0]);
  addEventListener("hashchange", () => fromHash() && pick(fromHash()));
}

/* ---------- people: one large on the stage, everyone beside it ---------- */
all(".spot").forEach((spot) => {
  const big = all(".podium img", spot),
    keys = all(".crew button", spot),
    crew = spot.querySelector(".crew"),
    stage = spot.querySelector(".stage"),
    who = spot.querySelector(".who"),
    n = keys.length;
  let now = 0,
    held = false,
    seen = false,
    until = 0;
  const put = (i) => {
    now = (i + n) % n;
    big.forEach((el, k) => {
      el.className =
        k === now
          ? "on"
          : k === (now + 1) % n
            ? "nx"
            : k === (now - 1 + n) % n
              ? "pv"
              : "";
    });
    keys.forEach((el, k) => el.setAttribute("aria-pressed", k === now));
    who.children[0].textContent = keys[now].querySelector("b").textContent;
    who.children[1].textContent =
      keys[now].querySelector("small")?.textContent || "";
    who.classList.remove("rise-name");
    void who.offsetWidth;
    if (!calm) who.classList.add("rise-name");
  };
  const pick = (i) => i !== now && put(i);
  keys.forEach((el, i) => {
    el.addEventListener(
      "pointerenter",
      (e) => e.pointerType === "mouse" && pick(i),
    );
    el.addEventListener("focus", () => el.matches(":focus-visible") && pick(i));
    el.addEventListener("click", () => {
      pick(i);
      until = Date.now() + 9000;
    });
  });
  crew.addEventListener("pointerenter", () => (held = true));
  crew.addEventListener("pointerleave", () => (held = false));
  crew.addEventListener("touchstart", () => (until = Date.now() + 9000), {
    passive: true,
  });
  put(0);
  if (calm) return;
  stage.addEventListener("pointermove", (e) => {
    const b = stage.getBoundingClientRect();
    stage.style.setProperty(
      "--rx",
      ((e.clientX - b.left) / b.width - 0.5) * 22,
    );
    stage.style.setProperty(
      "--ry",
      (0.5 - (e.clientY - b.top) / b.height) * 14,
    );
  });
  stage.addEventListener("pointerleave", () => {
    stage.style.setProperty("--rx", 0);
    stage.style.setProperty("--ry", 0);
  });
  new IntersectionObserver(([x]) => (seen = x.isIntersecting), {
    threshold: 0.35,
  }).observe(stage);
  setInterval(() => {
    if (!seen || held || document.hidden || Date.now() < until) return;
    if (crew.contains(document.activeElement)) return;
    put(now + 1);
    if (crew.scrollWidth > crew.clientWidth + 8) {
      const el = keys[now].parentNode;
      crew.scrollTo({
        left: el.offsetLeft - crew.offsetLeft - 20,
        behavior: "smooth",
      });
    }
  }, 3200);
});

/* ---------- questions ---------- */
const qa = document.querySelector(".qa");
if (qa) {
  const items = all("details", qa),
    topics = all(".qt button", qa),
    input = qa.querySelector("input"),
    none = qa.querySelector(".qn"),
    wide = matchMedia("(min-width: 1000px)");
  const show = (match, first) => {
    const seen = items.filter((x) => !(x.hidden = !match(x)));
    none.hidden = seen.length > 0;
    items.forEach((x) => x.hidden && (x.open = false));
    if (wide.matches && first && seen.length && !seen.some((x) => x.open))
      seen[0].open = true;
  };
  const topic = (id) => {
    input.value = "";
    topics.forEach((b) =>
      b.setAttribute("aria-pressed", b.dataset.pick === id),
    );
    show((x) => x.dataset.topic === id, true);
    qa.querySelector(".ql").scrollTop = 0;
  };
  const search = () => {
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return topic("rifah");
    topics.forEach((b) => b.setAttribute("aria-pressed", false));
    none.innerHTML =
      'No question matches. <a href="https://rifah.org/raise-ticket">Connect Rifah</a>';
    show((x) => {
      const text = x.textContent.toLowerCase();
      return words.every((w) => text.includes(w));
    }, true);
  };
  input.addEventListener("input", search);
  all("[data-pick]").forEach((b) =>
    b.addEventListener("click", () => topic(b.dataset.pick)),
  );
  /* on a wide screen the card is never empty: an open question stays open */
  items.forEach((x) =>
    x.querySelector("summary").addEventListener("click", (e) => {
      if (wide.matches && x.open) e.preventDefault();
    }),
  );
  const start = topics.find((b) => "#" + b.dataset.pick === location.hash);
  topic(start ? start.dataset.pick : "rifah");
  wide.addEventListener("change", () => {
    if (wide.matches && !items.some((x) => x.open))
      items.find((x) => !x.hidden)?.setAttribute("open", "");
  });
}
