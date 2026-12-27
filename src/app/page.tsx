"use client";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { usePrefs } from "@/components/Preferences";
import { Socials, Resume } from "@/components/Navbar";
import HeroVisualization from "@/components/HeroVisualization";
import Magnetic from "@/components/Magnetic";
import Activity from "@/components/Activity";
import Projects from "@/components/Projects";
import {
  About,
  Skills,
  Experience,
  Education,
  Contact,
} from "@/components/Sections";
export default function Home() {
  const { bn, t } = usePrefs();
  return (
    <div className="wrap">
      <section className="hero">
        <div className="copy">
          <span className="status">
            <i />
            {t("Open to AI/ML opportunities", "AI/ML নিয়ে কাজ করতে আগ্রহী")}
          </span>
          <h1>
            {bn ? (
              <>
                <span>আমি তৈরি করি</span>
                <span>
                  <em>এআই সিস্টেম</em> ও
                </span>
                <span>
                  <em>বুদ্ধিদীপ্ত ওয়েব অ্যাপ।</em>
                </span>
              </>
            ) : (
              <>
                <span>
                  I build{" "}
                  <em>
                    <u>AI</u> systems
                  </em>
                </span>
                <span>
                  and <em>intelligent</em>
                </span>
                <span>
                  <em>
                    <u>web</u> applications
                  </em>
                  .
                </span>
              </>
            )}
          </h1>
          <p className="intro">
            {t("Hi, I'm ", "হ্যালো, আমি ")}
            <strong>{t("Dipto Howlader Prethul", "দীপ্ত হাওলাদার পৃথুল")}</strong>
            {t(
              ". I build AI-powered applications, machine learning solutions, and automation tools that solve real-world problems.",
              "। বাস্তব সমস্যার সমাধানে আমি এআই অ্যাপ্লিকেশন, মেশিন লার্নিং মডেল ও অটোমেশন টুল তৈরি করি।",
            )}
          </p>
          <div className="actions">
            <Magnetic>
              <a href="#featured-work" className="btn primary">
                {t("Explore My Work", "আমার কাজ দেখুন")}
                <ArrowRight />
              </a>
            </Magnetic>
            <Magnetic>
              <Resume />
            </Magnetic>
          </div>
          <div className="identity">
            <div>
              AI/ML Engineer <b>|</b> Generative AI Developer
              <small>
                <MapPin size={14} />
                {t("Bangladesh", "বাংলাদেশ")}
              </small>
            </div>
            <Socials />
          </div>
        </div>
        <HeroVisualization />
      </section>
      <Projects featured />
      <Activity />
      <About />
      <Skills />
      <div className="history">
        <Experience />
        <Education />
      </div>
      <Contact />
    </div>
  );
}
