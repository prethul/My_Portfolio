"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { usePrefs } from "./Preferences";
import { createBrain } from "./Brain";
import { createNetwork } from "./NeuralScene";
import WebDevelopmentScene, { createWebFlow } from "./WebDevelopmentScene";
import SecurityScene, { createShield } from "./SecurityScene";
import s from "./HeroVisualization.module.css";

const duration = 6600,
  transition = 780;
const tabs = [
  ["AI", "এআই"],
  ["Web development", "ওয়েব ডেভেলপমেন্ট"],
  ["AI security", "এআই নিরাপত্তা"],
];
const captions = [
  ["AI that learns from data.", "ডেটা থেকে শেখে যে এআই।"],
  ["From a click to a database result.", "একটি ক্লিক থেকে ডেটাবেসের ফলাফল।"],
  ["Keeping data behind access checks.", "অনুমতি যাচাই করে তথ্য সুরক্ষিত রাখা।"],
];
type Controller = {
  select: (i: number) => void;
  pause: () => void;
  theme: (theme: string) => void;
};
export default function HeroVisualization() {
  const { theme, t } = usePrefs();
  const root = useRef<HTMLDivElement>(null);
  const controller = useRef<Controller | null>(null);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const host = root.current!,
      view = host.querySelector<HTMLElement>("." + s.view)!;
    const scenes = Array.from(
      view.querySelectorAll<HTMLElement>("[data-scene]"),
    );
    const labels = scenes.map((scene) =>
      scene.querySelectorAll<HTMLElement>("." + s.label),
    );
    const canvas = view.querySelector("canvas")!;
    const illustration = (name: string) =>
      name === "obsidian" ? createBrain(canvas) : createNetwork(canvas, name === "light");
    const render = [illustration(document.documentElement.dataset.theme || "obsidian"), createWebFlow(scenes[1]), createShield(scenes[2])];
    const bar = host.querySelectorAll<HTMLElement>("[data-progress]");
    const caption = host.querySelector<HTMLElement>("." + s.caption)!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let active = 0,
      previous = -1,
      elapsed = 0,
      fade = transition,
      frame = 0,
      last = 0,
      visible = false,
      stopped = false;
    let width = view.clientWidth,
      tx = 0,
      ty = 0,
      x = 0,
      y = 0;
    let touch: { x: number; y: number } | undefined;
    function paint() {
      const time = motion.matches ? 6100 : elapsed;
      const phase = fade / transition;
      const mix = phase * phase * (3 - 2 * phase);
      const layer = scenes[active];
      layer.style.opacity = String(mix);
      layer.style.transform = `rotateX(${-y * 5}deg) rotateY(${x * 8 + (1 - mix) * 17}deg) scale(${0.78 + 0.22 * mix})`;
      if (previous !== -1) {
        const out = scenes[previous];
        out.style.opacity = String(1 - mix);
        out.style.transform = `rotateX(${-y * 5}deg) rotateY(${x * 8 - mix * 17}deg) scale(${1 - 0.25 * mix})`;
        if (phase === 1) {
          out.style.visibility = "hidden";
          previous = -1;
        }
      }
      render[active](
        (time / 1000) * (active === 0 ? 1 : 1000),
        x,
        y,
        width * 0.91,
      );
      labels[active].forEach((node, i) => {
        node.style.transform = `translate(${x * (i + 1) * 2}px,${Math.sin(time * 0.0017 + i * 2) * 5 + y * 6}px)`;
      });
      bar[active].style.transform = `scaleX(${elapsed / duration})`;
      caption.style.opacity = String(0.35 + 0.65 * mix);
      caption.style.transform = `translateY(${(1 - mix) * 6}px)`;
    }
    function select(i: number) {
      if (previous !== -1) scenes[previous].style.visibility = "hidden";
      previous = i === active || stopped || motion.matches ? -1 : active;
      if (previous === -1) scenes[active].style.visibility = "hidden";
      bar[active].style.transform = "scaleX(0)";
      active = i;
      scenes[i].style.visibility = "visible";
      elapsed = 0;
      fade = previous === -1 ? transition : 0;
      setCurrent(i);
      paint();
    }
    function tick(now: number) {
      const delta = last ? now - last : 0;
      if (!last || delta >= (width < 440 ? 31 : 14)) {
        last = now;
        elapsed += delta;
        if (elapsed >= duration) select((active + 1) % 3);
        fade = Math.min(transition, fade + delta);
        const damping = 1 - Math.exp(-delta / 125);
        x += (tx - x) * damping;
        y += (ty - y) * damping;
        paint();
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible && !document.hidden && !stopped && !motion.matches)
        frame = requestAnimationFrame(tick);
    }
    function preference() {
      setReduced(motion.matches);
      if (motion.matches) {
        tx = ty = x = y = 0;
        fade = transition;
      }
      paint();
      sync();
    }
    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse" || stopped || motion.matches) return;
      const rect = view.getBoundingClientRect();
      tx = (2 * (event.clientX - rect.left)) / rect.width - 1;
      ty = (2 * (event.clientY - rect.top)) / rect.height - 1;
    }
    function leave() {
      tx = ty = 0;
    }
    function start(e: TouchEvent) {
      touch =
        e.touches.length === 1
          ? { x: e.touches[0].clientX, y: e.touches[0].clientY }
          : undefined;
    }
    function end(e: TouchEvent) {
      if (!touch) return;
      const dx = e.changedTouches[0].clientX - touch.x,
        dy = e.changedTouches[0].clientY - touch.y;
      touch = undefined;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.65)
        select((active + (dx < 0 ? 1 : 2)) % 3);
    }
    controller.current = {
      select,
      pause() {
        stopped = !stopped;
        setPaused(stopped);
        sync();
      },
      theme(value) {
        render[0] = illustration(value);
        paint();
      },
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const ro = new ResizeObserver(() => {
      width = view.clientWidth;
      paint();
    });
    io.observe(host);
    ro.observe(view);
    view.addEventListener("pointermove", move);
    view.addEventListener("pointerleave", leave);
    view.addEventListener("touchstart", start, { passive: true });
    view.addEventListener("touchend", end, { passive: true });
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", preference);
    preference();
    return () => {
      controller.current = null;
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      view.removeEventListener("pointermove", move);
      view.removeEventListener("pointerleave", leave);
      view.removeEventListener("touchstart", start);
      view.removeEventListener("touchend", end);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", preference);
    };
  }, []);
  useEffect(() => controller.current?.theme(theme), [theme]);
  return (
    <div ref={root} className={s.visual} data-hero-visual="">
      <div className={s.view} aria-hidden>
        <div className={s.scene} data-scene="ai">
          <canvas className={s.network} />
          <span className={s.label} style={{ left: "7%", top: "12%" }}>
            {t("Read documents", "নথি পড়া")}
          </span>
          <span className={s.label} style={{ right: "2%", top: "48%" }}>
            {t("Find patterns", "ধরন শনাক্ত করা")}
          </span>
          <span className={s.label} style={{ left: "12%", top: "82%" }}>
            {t("Generate answers", "উত্তর তৈরি")}
          </span>
        </div>
        <div className={s.scene} data-scene="web">
          <WebDevelopmentScene />
        </div>
        <div className={s.scene} data-scene="security">
          <SecurityScene />
        </div>
      </div>
      <div
        className={s.controls}
        role="group"
        aria-label={t("Hero animation", "অ্যানিমেশন")}
      >
        {tabs.map(([en, bn], i) => (
          <button
            type="button"
            key={en}
            aria-pressed={current === i}
            onClick={() => controller.current?.select(i)}
          >
            {t(en, bn)}
            <span data-progress="" />
          </button>
        ))}
        {!reduced && (
          <button
            type="button"
            onClick={() => controller.current?.pause()}
            aria-label={paused ? t("Play", "চালান") : t("Pause", "বিরতি")}
          >
            {paused ? <Play /> : <Pause />}
            <span>{paused ? t("Play", "চালান") : t("Pause", "বিরতি")}</span>
          </button>
        )}
      </div>
      <div className={s.caption}>
        {t(captions[current][0], captions[current][1])}
      </div>
    </div>
  );
}
