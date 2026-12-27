"use client";
import { useEffect, useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { GH, projects } from "@/data/site";
import { usePrefs } from "./Preferences";

type Event = { repo: { name: string }; created_at: string };

export default function Activity() {
  const { t, bn } = usePrefs();
  const [events, setEvents] = useState<Event[]>([]);
  useEffect(() => {
    const controller = new AbortController();
    const user = GH.split("/").pop();
    fetch(`https://api.github.com/users/${user}/events/public?per_page=50`, {
      signal: controller.signal, referrerPolicy: "no-referrer",
    }).then(async res => {
      if (res.ok) setEvents(await res.json());
    }).catch(() => { /* Keep the profile link available offline. */ });
    return () => controller.abort();
  }, []);
  const repos = [...new Set(events.map(e => e.repo.name))].slice(0, 3);
  return <aside className="activity">
    <a href={GH} target="_blank" rel="noreferrer">
      <Github /> {repos.length ? t("GitHub activity","GitHub কার্যক্রম") : "GitHub"} <ArrowUpRight />
    </a>
    {!repos.length && projects.slice(0, 3).map(p =>
      <a href={p.repo} key={p.repo} target="_blank" rel="noreferrer">
        <strong>{p.title}</strong>
        <small>{t("View repository", "রিপোজিটরি দেখুন")}</small>
      </a>
    )}
    {repos.map(name => {
      const recent = events.filter(e => e.repo.name === name);
      return <a key={name} href={"https://github.com/" + name} target="_blank" rel="noreferrer">
        <strong>{name.split("/")[1]}</strong>
        <small>{new Date(recent[0].created_at).toLocaleDateString(bn ? "bn" : "en", {day:"numeric", month:"short"})} · {recent.length} {t("events","ইভেন্ট")}</small>
      </a>;
    })}
  </aside>;
}
