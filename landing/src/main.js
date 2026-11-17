import "@fontsource/outfit/latin-400.css";
import "@fontsource/outfit/latin-500.css";
import "@fontsource/outfit/latin-600.css";
import "@fontsource/atkinson-hyperlegible-next/latin-400.css";
import "@fontsource/atkinson-hyperlegible-next/latin-700.css";
import "@fontsource/atkinson-hyperlegible-mono/latin-400.css";
import "./styles.css";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
root.classList.add("js");

const RAIL_END = 150; // seconds shown on the rail: 0:00 to 2:30
const BAR_COUNT = 76;

const fmt = (s) => {
  const t = Math.max(0, Math.round(s));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
};

/* ---------- Rail: the logo's bars as a clock ---------- */
const steps = [...document.querySelectorAll("[data-steps] > .step")];
const stepTimes = steps.map((s) => Number(s.dataset.t));
const clock = document.querySelector("[data-clock]");
const barsEl = document.querySelector("[data-rail-live]");
const marks = new Set(stepTimes.map((t) => Math.round((t / RAIL_END) * (BAR_COUNT - 1))));
const QUAKE_AT = { h: 2, m: 3 }; // 2:03 PM in the scenario
const statusEls = [...document.querySelectorAll("[data-status]")];
const statusText = statusEls.map((el) => el.textContent);

/** Fills a rail with the logo's bars; marks fall on the step times. */
function makeBars(el) {
  const out = [];
  for (let i = 0; i < BAR_COUNT; i++) {
    const bar = document.createElement("i");
    const h = 0.3 + 0.32 * Math.abs(Math.sin(i * 0.37)) + 0.18 * Math.abs(Math.sin(i * 1.31 + 1));
    bar.style.setProperty("--h", marks.has(i) ? "100%" : `${Math.round(h * 100)}%`);
    if (marks.has(i)) bar.classList.add("is-mark");
    el.append(bar);
    out.push(bar);
  }
  return out;
}

// Static rails: the hero shows the playhead at 0:00, the close shows the clock run out.
document.querySelectorAll("[data-bars]:not([data-rail-live])").forEach((el) => {
  const lit = Number(el.dataset.bars) * (BAR_COUNT - 1);
  makeBars(el).forEach((b, i) => b.classList.toggle("is-lit", i <= lit));
});

const bars = barsEl ? makeBars(barsEl) : [];
const labels = [];
if (barsEl) {
  stepTimes.forEach((t, i) => {
    const label = document.createElement("span");
    label.className = "rail__label";
    label.textContent = fmt(t);
    label.dataset.t = t;
    label.style.left = `${(t / RAIL_END) * 100}%`;
    if (i === 0) label.style.transform = "none";
    barsEl.append(label);
    labels.push(label);
  });
}

let lastLit = -1;
function setTime(seconds) {
  if (clock) clock.textContent = fmt(seconds);
  const lit = Math.round((seconds / RAIL_END) * (BAR_COUNT - 1));
  if (lit === lastLit) return;
  lastLit = lit;
  bars.forEach((b, i) => b.classList.toggle("is-lit", i <= lit));
  labels.forEach((l) => l.classList.toggle("is-lit", Number(l.dataset.t) <= seconds));
}
setTime(0);

/** Phone clocks in the story follow the rail: the quake hit at 2:03 PM. */
function setPhoneClock(seconds) {
  const total = QUAKE_AT.m + Math.floor(seconds / 60);
  const text = `${QUAKE_AT.h + Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
  statusEls.forEach((el) => {
    if (el.textContent !== text) el.textContent = text;
  });
}

/* ---------- Motion setup ---------- */
const mm = gsap.matchMedia();

mm.add(
  {
    motion: "(prefers-reduced-motion: no-preference)",
    story: "(min-width: 861px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)",
    finePointer: "(hover: hover) and (pointer: fine)",
  },
  (ctx) => {
    const { motion, story, finePointer } = ctx.conditions;
    const undoHero = motion ? heroMotion(finePointer) : undefined;
    const undoStory = story ? storyMode() : listMode();
    return () => {
      undoHero?.();
      undoStory();
    };
  },
);

/* Hero: the copy settles in, the call waveform talks, the phone follows the pointer. */
function heroMotion(finePointer) {
  gsap.from(".hero__copy > *", {
    y: 18,
    opacity: 0,
    duration: 0.9,
    delay: 0.15,
    ease: "expo.out",
    stagger: 0.08,
  });

  const undoWave = voiceWave();

  const phone = document.querySelector("[data-tilt]");
  if (!phone || !finePointer) return undoWave;
  const rx = gsap.quickTo(phone, "rotationX", { duration: 0.8, ease: "power3.out" });
  const ry = gsap.quickTo(phone, "rotationY", { duration: 0.8, ease: "power3.out" });
  gsap.set(phone, { rotationX: 7, rotationY: -16, rotationZ: 1 });
  const onMove = (e) => {
    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;
    ry(-16 + x * 8);
    rx(7 - y * 6);
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  return () => {
    window.removeEventListener("pointermove", onMove);
    undoWave();
  };
}

/**
 * A speaking voice: loudness rises and falls in syllables (about two a second) grouped into phrases with short
 * pauses, bars near the middle swing more, and every bar eases toward its target so the motion stays smooth.
 */
function voiceWave() {
  const bars = gsap.utils.toArray("[data-wave] i");
  if (!bars.length) return () => {};
  const resting = bars.map((b) => b.style.getPropertyValue("--h"));
  const mid = (bars.length - 1) / 2;
  const reach = bars.map((_, i) => 1 - 0.5 * Math.abs((i - mid) / mid) ** 1.5);
  const phase = bars.map(() => Math.random() * Math.PI * 2);
  const heights = bars.map(() => 0.12);
  const TAU = Math.PI * 2;
  let t = 0;

  const tick = (_time, deltaMs) => {
    t += Math.min(deltaMs, 50) / 1000;
    const syllable = 0.5 + 0.5 * Math.sin(TAU * 2 * t + 0.8 * Math.sin(TAU * 0.6 * t));
    const phrase = gsap.utils.clamp(0, 1, (Math.sin(TAU * 0.22 * t) + 0.7) * 1.6);
    const level = phrase * (0.3 + 0.7 * syllable);
    const ease = 1 - Math.exp(-deltaMs / 110);
    bars.forEach((bar, i) => {
      const wobble = 0.55 + 0.45 * Math.sin(TAU * 1.3 * t + phase[i]);
      const target = 0.12 + 0.88 * Math.min(1, 1.4 * level * reach[i] * wobble);
      heights[i] += (target - heights[i]) * ease;
      bar.style.setProperty("--h", heights[i].toFixed(3));
    });
  };

  let running = false;
  const run = (on) => {
    if (on === running) return;
    running = on;
    on ? gsap.ticker.add(tick) : gsap.ticker.remove(tick);
  };
  const st = ScrollTrigger.create({
    trigger: ".hero",
    start: "top bottom",
    end: "bottom top",
    onToggle: (self) => run(self.isActive),
  });
  run(st.isActive);

  return () => {
    run(false);
    st.kill();
    bars.forEach((b, i) => b.style.setProperty("--h", resting[i]));
  };
}

/* Desktop: one sticky stage, scroll drives the clock, the copy and the phone. */
function storyMode() {
  root.classList.add("is-story");
  const holder = document.querySelector("[data-phone-screens]");
  const phone = document.querySelector("[data-phone]");
  const screens = steps.map((step) => step.querySelector("[data-screen]"));
  screens.forEach((s) => holder.append(s));

  const capsByStep = screens.map((s) => [...s.querySelectorAll(".cap")]);
  const sieve = holder.querySelector(".sieve");
  let active = -1;
  let shook = false;

  gsap.set(phone, { rotationY: -12, rotationX: 5, transformPerspective: 1600 });

  function activate(i) {
    if (i === active) return;
    active = i;
    steps.forEach((s, k) => s.classList.toggle("is-active", k === i));
    screens.forEach((s, k) => s.classList.toggle("is-active", k === i));
  }

  function render(p) {
    const n = steps.length;
    const pos = Math.min(n - 0.0001, p * n);
    const i = Math.floor(pos);
    const local = pos - i;
    activate(i);

    const from = stepTimes[i];
    const to = i < n - 1 ? stepTimes[i + 1] : RAIL_END;
    const now = from + (to - from) * local;
    setTime(now);
    setPhoneClock(now);

    const caps = capsByStep[i];
    caps.forEach((cap, k, all) => {
      cap.classList.toggle("is-pending", local < (k / all.length) * 0.9);
    });
    // Keep the newest caption above the call buttons, like a live transcript.
    if (caps.length) {
      const shown = caps.filter((c) => !c.classList.contains("is-pending"));
      const last = shown[shown.length - 1];
      const list = caps[0].parentElement;
      const limit = screens[i].clientHeight - 104;
      // A transformed list becomes the captions' offsetParent; measure from the list either way.
      const base = last && last.offsetParent !== list ? list.offsetTop : 0;
      const bottom = last ? list.offsetTop + last.offsetTop - base + last.offsetHeight : 0;
      const shift = Math.max(0, bottom - limit);
      list.style.transform = shift ? `translateY(${-shift}px)` : "";
      list.style.clipPath = shift ? `inset(${shift}px 0 0 0)` : "";
    }
    if (sieve) {
      sieve.classList.toggle("is-sorted", i === 3 && local > 0.3);
    }

    gsap.to(phone, { rotationY: -12 + 9 * p, rotationX: 5 - 3 * p, duration: 0.6, overwrite: "auto" });

    if (i === 0 && local > 0.08 && !shook) {
      shook = true;
      gsap.fromTo(
        phone,
        { x: 0 },
        { x: 7, duration: 0.05, repeat: 11, yoyo: true, ease: "none", clearProps: "x" },
      );
    }
    if (i === 0 && local < 0.04) shook = false;
  }

  const st = ScrollTrigger.create({
    trigger: "[data-track]",
    start: () => `top ${parseFloat(getComputedStyle(root).getPropertyValue("--header-h")) || 68}px`,
    end: "bottom bottom",
    onUpdate: (self) => render(self.progress),
    invalidateOnRefresh: true,
  });
  render(st.progress);

  return () => {
    root.classList.remove("is-story");
    screens.forEach((s, k) => {
      s.classList.remove("is-active");
      steps[k].append(s);
    });
    steps.forEach((s) => s.classList.remove("is-active"));
    capsByStep.flat().forEach((c) => c.classList.remove("is-pending"));
    holder.querySelectorAll(".captions").forEach((l) => (l.style.transform = l.style.clipPath = ""));
    sieve?.classList.remove("is-sorted");
    statusEls.forEach((el, k) => (el.textContent = statusText[k]));
    gsap.set(phone, { clearProps: "all" });
  };
}

/* Phones and reduced motion: steps read top to bottom; the sticky rail keeps the clock. */
function listMode() {
  root.classList.add("is-list");
  steps.forEach((step, i) => {
    ScrollTrigger.create({
      trigger: step,
      start: "top 55%",
      end: "bottom 55%",
      onToggle: (self) => {
        if (self.isActive) setTime(stepTimes[i]);
      },
    });
  });
  return () => root.classList.remove("is-list");
}
