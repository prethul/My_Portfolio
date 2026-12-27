"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import {
  ArrowUpRight,
  Github,
  Files,
  MessagesSquare,
  Network,
  HeartPulse,
  TextQuote,
  Brain,
  Clapperboard,
} from "lucide-react";
import { projects } from "@/data/site";
import { usePrefs } from "./Preferences";
import Reveal from "./Reveal";
const art = [
  [
    Files,
    "#7cf8ce",
    "ইনভয়েস ও ব্যবসায়িক নথি থেকে তথ্য সংগ্রহ ও যাচাই করে। একই নথির একাধিক কপি শনাক্ত করে, বিভিন্ন নথির তথ্য মেলায় এবং হাইব্রিড সার্চের সুবিধা দেয়।",
  ],
  [
    MessagesSquare,
    "#97ccff",
    "বাংলাদেশের নানা প্রান্তের অপরিচিত মানুষের সঙ্গে পরিচয় গোপন রেখে সরাসরি কথা বলার প্ল্যাটফর্ম। নিবন্ধন ছাড়াই একান্তে বা গ্রুপে চ্যাট করা যায়, আর কমিউনিটি ওয়ালে নাম প্রকাশ না করেই পোস্ট করা যায়।",
  ],
  [
    Network,
    "#ffba79",
    "সহজে নোড সাজিয়ে ও সংযুক্ত করে স্বয়ংক্রিয় ওয়ার্কফ্লো তৈরি, কনফিগার ও চালানো যায়। নির্দিষ্ট সময়ে বা কোনো ঘটনা ঘটলে বিভিন্ন সেবা একসঙ্গে কাজ করে। এতে বারবার একই কাজ করার ঝামেলা কমে ও সময় বাঁচে।",
  ],
  [
    HeartPulse,
    "#ff9f96",
    "বুকিংয়ের আগে চ্যাটে উপসর্গ যাচাই করে। n8n দিয়ে Google Sheets-এ অ্যাপয়েন্টমেন্ট সংরক্ষণ করে এবং Gmail-এ নিশ্চিতকরণ পাঠায়।",
  ],
  [
    TextQuote,
    "#cfb5ff",
    "PyTorch-এ ফাইন-টিউন করা T5 মডেল দিয়ে লেখার সারাংশ তৈরি করে। FastAPI দিয়ে তৈরি অ্যাপটি Render-এ চলে।",
  ],
  [
    Brain,
    "#8ff0ff",
    "লেখায় মানসিক স্বাস্থ্য সমস্যার সম্ভাব্য লক্ষণ শনাক্ত করতে মেশিন লার্নিং ও NLP ব্যবহার করে।",
  ],
  [
    Clapperboard,
    "#ffdc8d",
    "চলচ্চিত্রের বিভিন্ন বৈশিষ্ট্য মিলিয়ে একই ধরনের সিনেমার পরামর্শ দেয়।",
  ],
] as const;
const filters = ["All", ...new Set(projects.map((p) => p.cat))];
export default function Projects({ featured = false }: { featured?: boolean }) {
  const { t } = usePrefs(),
    [filter, setFilter] = useState("All");
  const Heading = featured ? "h2" : "h1";
  const list =
    filter === "All"
      ? featured
        ? projects.slice(0, 3)
        : projects
      : projects.filter((p) => filter === p.cat);
  return (
    <section id="featured-work" className="section">
      <div className="row">
        <Heading>
          {featured
            ? t("Selected Work", "নির্বাচিত কাজ")
            : t("All Projects", "সব প্রকল্প")}
        </Heading>
        {featured && (
          <Link href="/projects">
            {t("All Projects", "সব প্রকল্প")} <ArrowUpRight />
          </Link>
        )}
      </div>
      <p>
        {t(
          "A collection of projects exploring artificial intelligence, machine learning, and automation.",
          "কৃত্রিম বুদ্ধিমত্তা, মেশিন লার্নিং ও অটোমেশন নিয়ে আমার কিছু কাজ।",
        )}
      </p>
      <div className="filters">
        {filters.map((f) => (
          <button
            key={f}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f === "All" ? t(f, "সব") : f}
          </button>
        ))}
      </div>
      <div className={featured && filter === "All" ? "projects showcase" : "projects"}>
        {list.map((p, i) => {
          const [Icon, color, bn] = art[projects.indexOf(p)] ?? [
            Files,
            "#7cf8ce",
            p.desc,
          ];
          return (
            <Reveal key={p.repo} delay={i * 50}>
              <article>
                {p.cover ? (
                  <div className="device">
                    <Image
                      src={p.cover.src}
                      alt={t(...p.cover.alt)}
                      className="projectCover"
                      placeholder="blur"
                      sizes="(max-width: 640px) 91vw, (max-width: 960px) 45vw, min(46vw, 740px)"
                    />
                  </div>
                ) : (
                  <div className="art" style={{ color }}>
                    <div>
                      <i />
                      <i />
                      <i />
                      <Icon aria-hidden />
                    </div>
                  </div>
                )}
                <div className="projectBody">
                  <small>{p.cat}</small>
                  <h3>{p.title}</h3>
                  {p.preview && <strong className="projectSubtitle">{t(...p.preview.subtitle)}</strong>}
                  <p>{t(p.desc, bn)}</p>
                  <div className="tags">
                    {p.stack.slice(0, 4).map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                  {p.preview && (
                    <details>
                      <summary>{t("Project details", "প্রকল্পের বিস্তারিত")}</summary>
                      <ul className="projectFeatures">
                        {p.preview.features.map(([en, bn]) => (
                          <li key={en}>{t(en, bn)}</li>
                        ))}
                      </ul>
                    </details>
                  )}
                  {p.stack.length > 4 && (
                    <details>
                      <summary>
                        {t("Full technology stack", "সব প্রযুক্তি")}
                      </summary>
                      {p.stack.slice(4).join(" · ")}
                    </details>
                  )}
                  <div className={p.preview ? "row projectLinks" : "row"}>
                    <a href={p.repo} target="_blank" rel="noreferrer">
                      <Github />
                      {p.preview ? t("View GitHub", "GitHub দেখুন") : "GitHub"} <ArrowUpRight />
                    </a>
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noreferrer">
                        {t("Live Demo", "ডেমো")} <ArrowUpRight />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
