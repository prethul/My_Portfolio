"use client";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { BrainCircuit, Workflow, Code2, Network, Bot } from "lucide-react";
import { skills } from "@/data/site";
import { skillDescriptions } from "@/data/skillDescriptions";
import { usePrefs } from "./Preferences";
import Reveal from "./Reveal";
import styles from "./SkillRows.module.css";

const groups = [BrainCircuit, Bot, Network, Code2, Workflow];
const names = [
  "এআই ও মেশিন লার্নিং",
  "জেনারেটিভ এআই ও LLM",
  "ডিপ লার্নিং",
  "প্রোগ্রামিং ও ডেটা",
  "ব্যাকএন্ড ও অটোমেশন",
];
const categories = Object.entries(skills);
type Selection = { index: number; skill?: string };

export default function SkillRows() {
  const { t, bn } = usePrefs();
  const [active, setActive] = useState<Selection | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const selected = active !== null;

  useEffect(() => {
    if (!selected) return;
    function outside(event: globalThis.PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setActive(null);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") setActive(null);
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [selected]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function spotlight(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const { currentTarget: row, clientX, clientY } = event;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const rect = row.getBoundingClientRect();
      row.style.setProperty("--mouse-x", clientX - rect.left + "px");
      row.style.setProperty("--mouse-y", clientY - rect.top + "px");
    });
  }

  function label(index: number) {
    const name = categories[index][0];
    return t(name, names[index] ?? name);
  }

  function info() {
    if (!active)
      return [
        t("Explore my toolkit", "আমার টুলকিট দেখুন"),
        t(
          "Hover or tap a skill to see how it works.",
          "কীভাবে কাজ করে জানতে কোনো দক্ষতার ওপর মাউস রাখুন বা ট্যাপ করুন।",
        ),
      ];
    const { index, skill } = active;
    if (skill) return [skill, t(...skillDescriptions[skill])];
    const count = categories[index][1].length;
    return [
      label(index),
      t(
        `${count} skills. Choose one to see how it works.`,
        `${count.toLocaleString("bn")}টি দক্ষতা। বিস্তারিত জানতে একটি বেছে নিন।`,
      ),
    ];
  }
  const [title, description] = info();
  return (
    <div
      ref={root}
      className={styles.list}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setActive(null);
      }}
    >
      {categories.map(([name, items], index) => {
        const Icon = groups[index] ?? Code2;
        const highlighted = active?.index === index;
        function controls(skill?: string) {
          const choose = () => setActive({ index, skill });
          return {
            type: "button" as const,
            onClick: choose,
            onFocus: (e: React.FocusEvent<HTMLButtonElement>) => {
              if (e.currentTarget.matches(":focus-visible")) choose();
            },
            "aria-pressed": highlighted && active?.skill === skill,
          };
        }
        return (
          <Reveal
            key={name}
            delay={(index + 1) * 70}
            className={highlighted ? styles.current : ""}
          >
            <div
              className={styles.row}
              data-active={highlighted}
              onPointerOver={(e) => {
                if (e.pointerType !== "mouse") return;
                const skill = (e.target as HTMLElement).closest<HTMLElement>(
                  "[data-skill]",
                )?.dataset.skill;
                if (!highlighted || active?.skill !== skill)
                  setActive({ index, skill });
              }}
              onPointerEnter={spotlight}
              onPointerMove={spotlight}
              onPointerLeave={(e) => {
                if (e.pointerType === "mouse") setActive(null);
              }}
              onClick={(e) => {
                if (!(e.target as HTMLElement).closest("button"))
                  setActive({ index });
              }}
            >
              <h3>
                <button {...controls()} className={styles.category}>
                  <Icon aria-hidden />
                  {label(index)}
                </button>
              </h3>
              <div className={styles.badges}>
                {items.map((skill) => (
                  <button
                    key={skill}
                    {...controls(skill)}
                    className={styles.badge}
                    data-skill={skill}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        );
      })}
      <div role="status" aria-atomic="true" className={styles.panel}>
        <div key={title + bn}>
          <strong>{title}</strong>
          <span>{description}</span>
        </div>
      </div>
    </div>
  );
}
