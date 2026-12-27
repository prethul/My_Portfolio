"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  Palette,
  ArrowUp,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Download,
} from "lucide-react";
import { EMAIL, GH, LI } from "@/data/site";
import { usePrefs } from "./Preferences";

export const routes = [
  ["/", "Home", "হোম"],
  ["/projects", "Work", "কাজ"],
  ["/about", "About", "পরিচিতি"],
  ["/contact", "Contact", "যোগাযোগ"],
  ["/skills", "Skills", "দক্ষতা"],
  ["/experience", "Experience", "অভিজ্ঞতা"],
  ["/education", "Education", "শিক্ষা"],
  ["/cv", "Resume", "জীবনবৃত্তান্ত"],
];
function Brand() {
  return (
    <Link href="/" className="brand">
      <img src="/icon.svg" alt="" width="38" height="38" />
      Dipto
    </Link>
  );
}
export function Socials() {
  const { t } = usePrefs();
  return (
    <div className="social">
      <a href={GH} target="_blank" rel="noreferrer" aria-label="GitHub">
        <Github />
      </a>
      <a href={LI} target="_blank" rel="noreferrer" aria-label="LinkedIn">
        <Linkedin />
      </a>
      <a href={"mailto:" + EMAIL} aria-label={t("Email", "ইমেইল")}>
        <Mail />
      </a>
    </div>
  );
}
export function Resume() {
  const { t } = usePrefs();
  return (
    <a href="/resume.pdf" download className="btn">
      <Download />
      {t("Download CV", "সিভি ডাউনলোড")}
    </a>
  );
}
export default function Navbar() {
  const path = usePathname(),
    { bn, theme, t, toggleLanguage, setTheme } = usePrefs();
  const [open, setOpen] = useState(false),
    trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => setOpen(false), [path]);
  const [section, setSection] = useState("/");
  useEffect(() => {
    if (path !== "/") return;
    const targets = [".hero", "#featured-work", ".about", ".contact"].map(
      (selector) => document.querySelector(selector),
    );
    function track() {
      let index = 0;
      targets.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < innerHeight * 0.38)
          index = i;
      });
      setSection(routes[index][0]);
    }
    track();
    window.addEventListener("scroll", track, { passive: true });
    return () => window.removeEventListener("scroll", track);
  }, [path]);
  const current = path === "/" ? section : path;
  const active = routes.findIndex(([url]) => url === current);
  const links = routes.map(([url, en, b]) => (
    <Link
      key={url}
      href={url}
      aria-current={
        url === current ? (url === path ? "page" : "location") : undefined
      }
      onClick={() => setOpen(false)}
    >
      {t(en, b)}
    </Link>
  ));
  return (
    <header
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <a href="#content" className="skip">
        {t("Skip to content", "মূল অংশে যান")}
      </a>
      <nav>
        <Brand />
        <div className="tabs">
          {active >= 0 && active < 4 && (
            <i style={{ transform: "translateX(" + active * 100 + "%)" }} />
          )}
          {links.slice(0, 4)}
        </div>
        <div className="tools">
          <button
            className="language"
            onClick={toggleLanguage}
            title={t("Switch to Bangla", "ইংরেজিতে দেখুন")}
          >
            <span className={!bn ? "chosen" : ""}>EN</span>
            <span className={bn ? "chosen" : ""}>BN</span>
            <span className="sr-only">
              {t("Switch to Bangla", "ইংরেজিতে দেখুন")}
            </span>
          </button>
          <label className="theme" title={t("Choose theme", "থিম বাছুন")}>
            <Palette />
            <select
              aria-label={t("Choose theme", "থিম বাছুন")}
              value={theme}
              onChange={e => setTheme(e.target.value)}
            >
              <option value="obsidian">Obsidian</option>
              <option value="nova">Nova</option>
              <option value="light">Paper</option>
              <option value="dark">Mint</option>
            </select>
          </label>
          <Link className="btn primary" href="/cv">
            {t("Resume", "জীবনবৃত্তান্ত")}
            <ArrowUpRight />
          </Link>
          <button
            ref={trigger}
            className="menu"
            aria-expanded={open}
            aria-controls="mobile"
            aria-label={t("Menu", "মেনু")}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      <div id="mobile" className={open ? "expanded" : ""}>
        {links}
      </div>
    </header>
  );
}
export function Footer() {
  const { t } = usePrefs();
  const [year, setYear] = useState(new Date().getFullYear());
  useEffect(() => setYear(new Date().getFullYear()), []);
  return (
    <footer className="wrap">
      <div className="row">
        <Brand />
        <Socials />
      </div>
      <div className="footlinks">
        {routes.map(([url, en, b]) => (
          <Link href={url} key={url}>
            {url === "/projects" ? t("Projects", "প্রকল্প") : t(en, b)}
          </Link>
        ))}
        <a href={"mailto:" + EMAIL}>{EMAIL}</a>
      </div>
      <div className="row">
        <small>© {year} Dipto Howlader Prethul</small>
        <a href="#top">
          {t("Back to top", "উপরে ফিরুন")} <ArrowUp />
        </a>
      </div>
    </footer>
  );
}
