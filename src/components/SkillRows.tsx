"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BrainCircuit,
  Bot,
  Network,
  Code2,
  Workflow,
  Database,
  Github,
  Boxes,
  Table2,
  MessageSquareText,
  Layers,
  ScanEye,
  RefreshCw,
  Webhook,
  Search,
  SlidersHorizontal,
  CircuitBoard,
  Link2,
  Box,
  BarChart3,
  Server,
  Zap,
  Sparkles,
  ClipboardCheck,
  FileText,
  GitBranch,
  Monitor,
  Terminal,
  Shapes,
} from "lucide-react";
import { skills } from "@/data/site";
import { skillDescriptions } from "@/data/skillDescriptions";
import { usePrefs } from "./Preferences";
import { useSkillScroll } from "./useSkillScroll";
import styles from "./SkillRows.module.css";

const categories = Object.entries(skills);
const count = categories.length;
const groups: Record<string, [typeof BrainCircuit, string]> = {
  "AI & Machine Learning": [BrainCircuit, "এআই ও মেশিন লার্নিং"],
  "Generative AI & LLMs": [Bot, "জেনারেটিভ এআই ও LLM"],
  "Deep Learning": [Network, "ডিপ লার্নিং"],
  "Programming & Data": [Code2, "প্রোগ্রামিং ও ডেটা"],
  "Backend & Automation": [Workflow, "ব্যাকএন্ড ও অটোমেশন"],
};
const tools: Record<string, typeof BrainCircuit> = {
  "Supervised & Unsupervised Learning": Shapes,
  NLP: MessageSquareText,
  "Feature Engineering": SlidersHorizontal,
  "Data Preprocessing": Layers,
  "Model Evaluation": ClipboardCheck,
  LangChain: Link2,
  LangGraph: GitBranch,
  RAG: Search,
  "Multi-Agent Systems": Boxes,
  "Google Gemini": Sparkles,
  OpenAI: Bot,
  "Prompt Engineering": Terminal,
  ANN: CircuitBoard,
  CNN: ScanEye,
  RNN: RefreshCw,
  "Hugging Face (T5 fine-tuning)": FileText,
  NumPy: Box,
  Pandas: Table2,
  Matplotlib: BarChart3,
  SQL: Database,
  FastAPI: Zap,
  Streamlit: Monitor,
  n8n: Workflow,
  "REST APIs": Server,
  Webhooks: Webhook,
  "Git & GitHub": Github,
};
function ToolIcon({ name }: { name: string }) {
  if (name === "Python")
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        {[0, 180].map((angle) => (
          <path
            key={angle}
            transform={`rotate(${angle} 12 12)`}
            fillRule="evenodd"
            d="M7 3Q7 1 12 1T17 3V9Q17 11.5 14 11.5H9Q5.5 11.5 5.5 15V17H4Q1 17 1 12T4 7H12V6H7ZM10 3a1 1 0 1 0 0 2 1 1 0 1 0 0-2"
          />
        ))}
      </svg>
    );
  if (name === "PyTorch")
    return (
      <svg viewBox="0 0 24 24" aria-hidden>
        <path
          d="M12 2 5 9a9 9 0 1 0 13 0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <circle cx="15.5" cy="5.5" r="1.8" fill="currentColor" />
      </svg>
    );
  if (name === "JavaScript") return <b aria-hidden>JS</b>;
  const Icon = tools[name] ?? Code2;
  return <Icon aria-hidden />;
}
function offset(i: number, index: number) {
  const d = i - index;
  return d > count / 2 ? d - count : d < -count / 2 ? d + count : d;
}
export default function SkillRows({ standalone }: { standalone?: boolean }) {
  const { t, bn } = usePrefs();
  const { rail, stage, index, pinned, select, advance } = useSkillScroll(count);
  const [skill, setSkill] = useState<string | null>(null);
  const previous = useRef(index);
  const nav = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const frame = useRef(0);
  const motion = useRef<MediaQueryList | null>(null);
  const Heading = standalone ? "h1" : "h2";
  const number = (n: number) =>
    n.toLocaleString(bn ? "bn" : "en", { minimumIntegerDigits: 2 });
  const label = (name: string) => t(name, groups[name]?.[1] ?? name);
  const arcStep = Math.min(18, 76 / Math.max(2, count - 1));
  useEffect(() => {
    previous.current = index;
    setSkill(null);
    const list = nav.current!;
    const current = list.children[index] as HTMLElement;
    function center() {
      if (list.scrollWidth > list.clientWidth)
        list.scrollTo({
          left:
            current.offsetLeft + (current.offsetWidth - list.clientWidth) / 2,
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : "smooth",
        });
    }
    const resize = new ResizeObserver(center);
    resize.observe(list);
    resize.observe(current);
    center();
    return () => resize.disconnect();
  }, [index, bn]);
  useEffect(() => {
    if (!skill) return;
    function clear(event: PointerEvent) {
      if (!(event.target as Element).closest("[data-skill]")) setSkill(null);
    }
    document.addEventListener("pointerdown", clear);
    return () => document.removeEventListener("pointerdown", clear);
  }, [skill]);
  useEffect(() => {
    motion.current = matchMedia("(prefers-reduced-motion: no-preference)");
    return () => cancelAnimationFrame(frame.current);
  }, []);
  const description = skill && skillDescriptions[skill];
  return (
    <div ref={rail} className={styles.rail} data-pinned={pinned}>
      <div
        className={styles.stage}
        ref={stage}
        role="region"
        aria-label={t("Skills & tools", "দক্ষতা ও প্রযুক্তি")}
        onKeyDown={(event) => {
          if (event.key === "Escape") setSkill(null);
          if (
            !["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(
              event.key,
            ) ||
            event.altKey ||
            event.ctrlKey ||
            event.metaKey
          )
            return;
          const direction = ["ArrowLeft", "ArrowUp"].includes(event.key) ? -1 : 1;
          if (index + direction < 0 || index + direction >= count) return;
          event.preventDefault();
          if ((event.target as HTMLElement).closest("[data-skill]"))
            nav.current
              ?.querySelector<HTMLButtonElement>("[aria-pressed=true]")
              ?.focus({ preventScroll: true });
          advance(direction);
        }}
      >
        <div className={styles.head}>
          <Heading>
            {t("Skills & tools", "দক্ষতা ও প্রযুক্তি")}
            <span>.</span>
          </Heading>
          <div className={styles.controls}>
            <div className={styles.counter}>
              <strong key={index}>{number(index + 1)}</strong> / {number(count)}
            </div>
            <button
              type="button"
              aria-label={t("Previous category", "আগের বিভাগ")}
              aria-disabled={index === 0}
              onClick={() => index > 0 && advance(-1)}
            >
              <ArrowLeft />
            </button>
            <button
              type="button"
              aria-label={t("Next category", "পরের বিভাগ")}
              aria-disabled={index === count - 1}
              onClick={() => index < count - 1 && advance(1)}
            >
              <ArrowRight />
            </button>
          </div>
        </div>
        <div className={styles.scene}>
          <div className={styles.orbit}>
            <div className={styles.rings} aria-hidden>
              <div style={{ transform: `rotate(${-index * arcStep}deg)` }} />
            </div>
            <div
              ref={nav}
              className={styles.labels}
              role="group"
              aria-label={t("Skill categories", "দক্ষতার বিভাগ")}
            >
              {categories.map(([name], i) => {
                const Icon = groups[name]?.[0] ?? Code2;
                const angle = (offset(i, index) * arcStep * Math.PI) / 180;
                return (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={index === i}
                    data-wrap={
                      Math.abs(offset(i, index) - offset(i, previous.current)) >
                      count / 2
                    }
                    onClick={() => select(i)}
                    style={
                      {
                        "--dx": 1 - Math.cos(angle),
                        "--dy": Math.sin(angle),
                      } as CSSProperties
                    }
                  >
                    <span>{label(name)}</span>
                    <i>
                      <Icon aria-hidden />
                    </i>
                  </button>
                );
              })}
            </div>
            <div className={styles.wire} aria-hidden>
              <i key={index} />
            </div>
          </div>
          <div
            className={styles.stack}
            onTouchStart={(e) => {
              const point = e.touches[0];
              touch.current =
                e.touches.length === 1
                  ? { x: point.clientX, y: point.clientY }
                  : null;
            }}
            onTouchCancel={() => (touch.current = null)}
            onTouchEnd={(e) => {
              if (!touch.current) return;
              const dx = e.changedTouches[0].clientX - touch.current.x,
                dy = e.changedTouches[0].clientY - touch.current.y;
              touch.current = null;
              if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.6)
                advance(dx < 0 ? 1 : -1);
            }}
          >
            {categories.map(([name, items], i) => {
              const pos = offset(i, index),
                active = pos === 0,
                preview = Math.abs(pos) === 1;
              const Icon = groups[name]?.[0] ?? Code2;
              return (
                <div
                  key={name}
                  className={styles.card}
                  data-position={
                    active ? "active" : preview ? "preview" : "hidden"
                  }
                  aria-hidden={!active}
                  style={
                    {
                      "--side": Math.sign(pos),
                      "--depth": Math.min(2, Math.abs(pos)),
                    } as CSSProperties
                  }
                  onPointerMove={(e) => {
                    if (
                      !active ||
                      e.pointerType !== "mouse" ||
                      !motion.current?.matches
                    )
                      return;
                    const { currentTarget, clientX, clientY } = e;
                    cancelAnimationFrame(frame.current);
                    frame.current = requestAnimationFrame(() => {
                      const rect = currentTarget.getBoundingClientRect();
                      currentTarget.style.setProperty(
                        "--mouse-x",
                        clientX - rect.left + "px",
                      );
                      currentTarget.style.setProperty(
                        "--mouse-y",
                        clientY - rect.top + "px",
                      );
                    });
                  }}
                >
                  <div className={styles.meta}>
                    <Icon aria-hidden />
                    {number(i + 1)}
                    <i />
                    {t(
                      items.length + " skills",
                      items.length.toLocaleString("bn") + "টি দক্ষতা",
                    )}
                  </div>
                  <h3>{label(name)}</h3>
                  <div className={styles.badges}>
                    {items.map((item) => (
                      <button
                        type="button"
                        key={item}
                        tabIndex={active ? 0 : -1}
                        disabled={!active}
                        data-skill={item}
                        aria-pressed={active && skill === item}
                        onPointerEnter={(e) => {
                          if (e.pointerType === "mouse") setSkill(item);
                        }}
                        onPointerLeave={(e) => {
                          if (e.pointerType === "mouse") setSkill(null);
                        }}
                        onClick={() => setSkill(item)}
                        onFocus={() => setSkill(item)}
                        onBlur={() => setSkill(null)}
                      >
                        <ToolIcon name={item} />
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
            {[-1, 1].map((side) => {
              const i = (index + side + count) % count;
              return (
                <button
                  key={side}
                  type="button"
                  tabIndex={-1}
                  className={styles.preview}
                  aria-label={label(categories[i][0])}
                  onClick={() => select(i)}
                />
              );
            })}
          </div>
        </div>
        <div className={styles.bottom}>
          <div className={styles.info} role="status" aria-atomic="true">
            <span className="sr-only">{label(categories[index][0])}. </span>
            <div key={(skill ?? "default") + index}>
              {description ? (
                <>
                  <strong>{skill}</strong> · {t(...description)}
                </>
              ) : pinned ? (
                t(
                  "Scroll to switch categories · Hover over a skill to explore.",
                  "বিভাগ বদলাতে স্ক্রল করুন · বিস্তারিত জানতে দক্ষতার ওপর মাউস রাখুন।",
                )
              ) : (
                t(
                  "Choose a category · Hover or tap a skill to explore.",
                  "বিভাগ বেছে নিন · বিস্তারিত জানতে কোনো দক্ষতায় ট্যাপ করুন।",
                )
              )}
            </div>
          </div>
          <div className={styles.progress}>
            {categories.map(([name], i) => (
              <button
                key={name}
                type="button"
                aria-label={label(name)}
                aria-pressed={i === index}
                onClick={() => select(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
