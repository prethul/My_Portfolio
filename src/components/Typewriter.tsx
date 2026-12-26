"use client";
import { useEffect, useRef, useState } from "react";
const words = [
  "Generative AI",
  "LLM Applications",
  "Multi-Agent Systems",
  "n8n Automation",
  "Machine Learning",
];
export default function Typewriter() {
  const [still, setStill] = useState(true);
  const text = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!text.current || !("IntersectionObserver" in window)) return;
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => setStill(query.matches || !visible);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(text.current);
    query.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      query.removeEventListener("change", sync);
    };
  }, []);
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    if (still) return;
    const w = words[i];
    const t = setTimeout(
      () => {
        if (!del && n < w.length) setN(n + 1);
        else if (!del) setDel(true);
        else if (n > 0) setN(n - 1);
        else {
          setDel(false);
          setI((i + 1) % words.length);
        }
      },
      del ? 40 : n === w.length ? 1200 : 80,
    );
    return () => clearTimeout(t);
  }, [n, del, i, still]);
  if (still) return <span ref={text} className="text-gold">{words[0]}</span>;
  return (
    <span ref={text} className="text-gold">
      {words[i].slice(0, n)}
      <span className="ml-0.5 animate-[blink_1s_steps(1)_infinite]">|</span>
    </span>
  );
}
