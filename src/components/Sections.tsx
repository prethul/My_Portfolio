"use client";
import Image from "next/image";
import Link from "next/link";
import {
  BrainCircuit,
  Workflow,
  Code2,
  Network,
  Bot,
  ExternalLink,
  MapPin,
} from "lucide-react";
import { EMAIL, skills, experience } from "@/data/site";
import { usePrefs } from "./Preferences";
import { Resume, Socials } from "./Navbar";
import ContactForm from "./ContactForm";
import CopyEmail from "./CopyEmail";
import Reveal from "./Reveal";
import Typewriter from "./Typewriter";
type Props = { standalone?: boolean };
function Title({
  standalone,
  children,
}: Props & { children: React.ReactNode }) {
  return standalone ? <h1>{children}</h1> : <h2>{children}</h2>;
}
export function About({ standalone }: Props) {
  const { t } = usePrefs();
  return (
    <section className="section about">
      <Reveal>
        <Image
          src="/profile.png"
          alt="Dipto Howlader Prethul"
          width={500}
          height={535}
          sizes="(max-width: 760px) 90vw, 420px"
        />
      </Reveal>
      <div>
        <Title standalone={standalone}>{t("About me", "আমার পরিচিতি")}</Title>
        <h3>Dipto Howlader Prethul</h3>
        <small>
          <MapPin />
          {t("Bangladesh", "বাংলাদেশ")}
        </small>
        <p>
          {t(
            "I’m a final-year Computer Science and Engineering student at Uttara University, working toward a career in AI/ML engineering. I like following a problem from raw data through feature engineering and model evaluation to a working application.",
            "আমি উত্তরা বিশ্ববিদ্যালয়ের কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং বিভাগের শেষ বর্ষের শিক্ষার্থী। AI/ML ইঞ্জিনিয়ার হিসেবে কাজ করতে চাই। ডেটা প্রস্তুতি থেকে ফিচার ইঞ্জিনিয়ারিং, মডেল মূল্যায়ন এবং অ্যাপ তৈরির প্রতিটি ধাপে কাজ করতে ভালো লাগে।",
          )}
        </p>
        <p>
          {t(
            "My interests span machine learning, deep learning and generative AI. I build LLM applications and chatbots, design prompts for multi-agent workflows and connect APIs with n8n and webhooks.",
            "মেশিন লার্নিং, ডিপ লার্নিং ও জেনারেটিভ এআই নিয়ে আমার আগ্রহ। আমি LLM অ্যাপ ও চ্যাটবট তৈরি করি, একাধিক এজেন্টের জন্য প্রম্পট লিখি এবং n8n ও ওয়েবহুক দিয়ে API সংযুক্ত করি।",
          )}
        </p>
        <p>
          {t("Currently exploring", "এখন শিখছি")} <Typewriter />
        </p>
        <div className="actions">
          <Resume />
          <Link href="/experience">{t("Experience", "অভিজ্ঞতা")}</Link>
          <Link href="/education">{t("Education", "শিক্ষা")}</Link>
        </div>
      </div>
    </section>
  );
}
const groups = [BrainCircuit, Bot, Network, Code2, Workflow];
export function Skills({ standalone }: Props) {
  const { t } = usePrefs();
  return (
    <section className="section">
      <Title standalone={standalone}>
        {t("Skills & tools", "দক্ষতা ও প্রযুক্তি")}
      </Title>
      {Object.entries(skills).map(([name, items], i) => {
        const Icon = groups[i] ?? Code2;
        return (
          <Reveal key={name} className="skill">
            <h3>
              <Icon />
              {t(
                name,
                [
                  "এআই ও মেশিন লার্নিং",
                  "জেনারেটিভ এআই ও LLM",
                  "ডিপ লার্নিং",
                  "প্রোগ্রামিং ও ডেটা",
                  "ব্যাকএন্ড ও অটোমেশন",
                ][i] ?? name,
              )}
            </h3>
            <div className="tags">
              {items.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
          </Reveal>
        );
      })}
    </section>
  );
}
const jobs = [
  ...experience,
  {
    role: "Executive Member & Event Group Leader",
    org: experience[0].org,
    when: "Leadership",
    desc: "Executive member of UUMLC and group leader for a university-organized event, coordinating a team and handling logistics.",
  },
];
export function Experience({ standalone }: Props) {
  const { t } = usePrefs();
  return (
    <section className="section">
      <Title standalone={standalone}>{t("Experience", "অভিজ্ঞতা")}</Title>
      <ol>
        {jobs.map((job, i) => (
          <li key={job.role}>
            <Reveal delay={i * 80}>
              <small>{t(job.when, i === 2 ? "নেতৃত্ব" : "বর্তমান")}</small>
              <h3>
                {t(
                  job.role,
                  [
                    "পাইথন ও মেশিন লার্নিং প্রশিক্ষক",
                    "কোডিং প্রশিক্ষক (রিমোট)",
                    "নির্বাহী সদস্য ও ইভেন্ট দলের প্রধান",
                  ][i],
                )}
              </h3>
              {job.org}
              <p>
                {t(
                  job.desc,
                  [
                    "অনলাইনে পাইথন ও মেশিন লার্নিংয়ের মৌলিক বিষয় থেকে হাতে-কলমে মডেল তৈরি শেখাই।",
                    "অনলাইন ক্লাসে শিক্ষার্থীদের ব্যবহারিক প্রোগ্রামিং দক্ষতা গড়ে তুলতে সাহায্য করি।",
                    "ক্লাবের নির্বাহী সদস্য হিসেবে বিশ্ববিদ্যালয়ের একটি অনুষ্ঠানে দলের নেতৃত্ব ও আয়োজনের দায়িত্ব পালন করেছি।",
                  ][i],
                )}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
export function Education({ standalone }: Props) {
  const { t } = usePrefs();
  const items = [
    [
      "BSc in Computer Science & Engineering",
      "Uttara University",
      t("Expected graduation 2027", "সম্ভাব্য স্নাতক সমাপ্তি ২০২৭"),
    ],
    ["HSC", "M.E.H Arif College", "GPA 5.00 / 5.00"],
    ["SSC", "BARI High School", "GPA 4.83 / 5.00"],
    [
      "AI/ML Engineering, Batch 2",
      "Phitron",
      t("Currently studying", "অধ্যয়নরত"),
    ],
    ["Complete Data Analytics", "Code With Harry"],
  ];
  return (
    <section className="section">
      <Title standalone={standalone}>{t("Education", "শিক্ষা")}</Title>
      <ol>
        {items.map(([title, org, note], i) => (
          <li key={title}>
            <Reveal delay={i * 60}>
              <h3>{title}</h3>
              {org}
              <small>{note}</small>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
export function Contact({ standalone }: Props) {
  const { t } = usePrefs();
  return (
    <section className="section contact">
      <div>
        <Title standalone={standalone}>
          {t(
            "Let's build something useful.",
            "চলুন, কাজে লাগে এমন কিছু তৈরি করি।",
          )}
        </Title>
        <p>
          {t(
            "I'm open to AI/ML opportunities, exciting projects, and meaningful collaborations.",
            "AI/ML নিয়ে কাজ করতে, নতুন প্রকল্পে যুক্ত হতে ও একসঙ্গে কিছু তৈরি করতে আগ্রহী।",
          )}
        </p>
        <a href={"mailto:" + EMAIL}>{EMAIL}</a>
        <Socials />
        <div className="actions">
          <CopyEmail />
          <Resume />
        </div>
      </div>
      <ContactForm />
    </section>
  );
}
export function CV() {
  const { t } = usePrefs();
  return (
    <section className="section">
      <h1>{t("My CV", "আমার জীবনবৃত্তান্ত")}</h1>
      <div className="actions">
        <Resume />
        <a href="/resume.pdf" target="_blank" rel="noreferrer">
          <ExternalLink />
          {t("Open in new tab", "নতুন ট্যাবে খুলুন")}
        </a>
      </div>
      <object
        data="/resume.pdf#view=FitH"
        type="application/pdf"
        aria-label={t("CV preview", "জীবনবৃত্তান্তের প্রিভিউ")}
      >
        <p>
          {t(
            "Preview unavailable. Open or download the PDF above.",
            "প্রিভিউ দেখা যাচ্ছে না। উপরের লিংক থেকে পিডিএফ খুলুন বা ডাউনলোড করুন।",
          )}
        </p>
      </object>
    </section>
  );
}
