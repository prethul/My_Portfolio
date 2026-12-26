"use client";
import { useEffect, useRef, useState } from "react";

// Native sticky positioning supplies the travel. The page remains the only scroller.
export function useSkillScroll(count: number) {
  const rail = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const selected = useRef(index);
  useEffect(() => {
    selected.current = index;
  }, [index]);
  const [pinned, setPinned] = useState(false);
  const travel = useRef({ top: 0, step: 0 });
  const pending = useRef<number | null>(null);
  const reset = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => {
    const track = rail.current!,
      panel = stage.current!;
    const desktop = matchMedia(
      "(min-width: 961px) and (prefers-reduced-motion: no-preference) and (pointer: fine)",
    );
    let raf = 0,
      visible = false;
    function sync() {
      raf = 0;
      const { top, step } = travel.current;
      if (!visible || !step) return;
      const bounds = track.getBoundingClientRect();
      if (bounds.bottom <= 0 || bounds.top >= innerHeight) return;
      const next = Math.max(
        0,
        Math.min(count - 1, Math.round((top - bounds.top) / step)),
      );
      setIndex(next);
      if (pending.current !== null) {
        clearTimeout(reset.current);
        reset.current = setTimeout(() => {
          pending.current = null;
        }, 140);
      }
    }
    function schedule() {
      if (visible && travel.current.step && !raf)
        raf = requestAnimationFrame(sync);
    }
    function measure() {
      const h = panel.offsetHeight;
      const fits = desktop.matches && count > 1 && h + 126 <= innerHeight;
      const bounds = track.getBoundingClientRect();
      const start = bounds.top + window.scrollY;
      const top = Math.min(
        Math.round(start),
        Math.round(104 + Math.max(0, innerHeight - h - 120) / 2),
      );
      const step = fits ? Math.round(Math.min(460, innerHeight * 0.42)) : 0;
      const old = travel.current;
      travel.current = { top, step };
      panel.style.top = step ? top + "px" : "";
      track.style.setProperty("--travel", step * (count - 1) + "px");
      setPinned(fits);
      // Keep the same card in view if a resize shortens or removes the sticky track.
      if (visible && old.step !== step) {
        const before = old.top - bounds.top;
        if (before >= -64 && before <= old.step * (count - 1) + 64) {
          pending.current = null;
          window.scrollTo({
            top: start - (step ? top : 104) + selected.current * step,
            behavior: "instant",
          });
        }
      }
      schedule();
    }
    const resize = new ResizeObserver(measure);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      panel.dataset.visible = String(visible);
      schedule();
    });
    resize.observe(panel);
    observer.observe(track);
    measure();
    desktop.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(reset.current);
      desktop.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", schedule);
    };
  }, [count]);
  function select(next: number) {
    if (next < 0 || next >= count) return;
    const { top, step } = travel.current;
    if (!step) {
      setIndex(next);
      return;
    }
    const start =
      window.scrollY + rail.current!.getBoundingClientRect().top - top;
    pending.current = next;
    clearTimeout(reset.current);
    reset.current = setTimeout(() => {
      pending.current = null;
    }, 700);
    window.scrollTo({ top: start + step * next, behavior: "smooth" });
  }
  function advance(direction: number) {
    select((pending.current ?? index) + direction);
  }
  return { rail, stage, index, pinned, select, advance };
}
