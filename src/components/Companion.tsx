"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Send, Sparkles, Terminal, X } from "lucide-react";
import { usePrefs } from "./Preferences";
import { routes } from "./Navbar";
import { answer } from "./portfolioAnswers";

export default function Companion() {
  const { t, bn } = usePrefs();
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const [commands, setCommands] = useState(false);
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<Awaited<ReturnType<typeof answer>>>();
  const [busy, setBusy] = useState(false);
  const request = useRef(0);
  function open(terminal: boolean) {
    setCommands(terminal);
    setQuery("");
    dialog.current?.showModal();
    input.current?.focus();
  }
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open(true);
      }
    }
    function scroll() {
      document.body.classList.toggle("scrolled", window.scrollY > 48);
    }
    function move(e: PointerEvent) {
      if (cursor.current && e.pointerType === "mouse")
        cursor.current.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`;
    }
    scroll();
    window.addEventListener("scroll", scroll, {passive: true});
    window.addEventListener("keydown", shortcut);
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("keydown", shortcut);
      window.removeEventListener("pointermove", move);
    };
  }, []);
  const matches = routes.filter(route =>
    route.join(" ").toLowerCase().includes(query.trim().replace(/^cd +/, "").toLowerCase())
  );
  async function ask(q: string) {
    if (!q.trim()) return;
    const id = ++request.current;
    setQuery(q);
    setBusy(true);
    const response = await answer(q, bn || /[ঀ-৿]/.test(q));
    if (id === request.current) {
      setResult(response);
      setBusy(false);
    }
  }
  const title = t("Ask Dipto", "দীপ্তকে জিজ্ঞাসা করুন");
  return <>
    <div ref={cursor} className="cursorGlow" aria-hidden />
    <button className="askButton" onClick={() => open(false)} aria-label={title}>
      <Sparkles /><span>{title}</span>
    </button>
    <dialog className="companion" ref={dialog} aria-labelledby="assistantTitle"
      onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
      <div>
        <div className="row">
          <strong id="assistantTitle">{commands ? "Dipto / Terminal" : title}</strong>
          <button onClick={() => dialog.current?.close()} aria-label={t("Close","বন্ধ করুন")}><X /></button>
        </div>
        <p>{commands ? t("Type a page name or cd /projects", "পাতার নাম বা cd /projects লিখুন")
          : t("Ask about skills, experience or a project.", "দক্ষতা, অভিজ্ঞতা বা প্রকল্প সম্পর্কে জানতে চান?")}</p>
        <form onSubmit={e => {
          e.preventDefault();
          if (!commands) return void ask(query);
          if (matches.length) {
            dialog.current?.close();
            router.push(matches[0][0]);
          }
        }}>
          {commands && <code>$</code>}
          <input ref={input} value={query} maxLength={240} aria-label={t("Question or command","প্রশ্ন বা কমান্ড")}
            placeholder={commands ? "cd /" : t("What is FinSight?", "দক্ষতা কী কী?")}
            onChange={e => setQuery(e.target.value)} />
          <button aria-label={t("Submit","পাঠান")}><Send /></button>
        </form>
        {commands ? <div className="commandList">
          {matches.map(([path,en,b]) => <Link href={path} key={path} onClick={() => dialog.current?.close()}>
            {t(en,b)} <code>{path}</code>
          </Link>)}
          {!matches.length && t("No matching page", "পাতা পাওয়া যায়নি")}
        </div> : <>
          <div className="suggestions">
            {[t("Skills","দক্ষতা"),t("Experience","অভিজ্ঞতা"),t("Projects","প্রকল্প"),t("Contact","যোগাযোগ")].map(q =>
              <button key={q} onClick={() => ask(q)}>{q}</button>)}
          </div>
          <div aria-live="polite" className="reply">
            {busy ? "…" : result && <>
              <small>{result.model ? "On-device AI" : t("Portfolio search","পোর্টফোলিও অনুসন্ধান")}</small>
              <p>{result.text}</p>
              {result.href && <Link href={result.href} onClick={() => dialog.current?.close()}>
                {t("View page","পাতা দেখুন")} <ArrowUpRight />
              </Link>}
            </>}
          </div>
        </>}
        <button className="modeSwitch" onClick={() => open(!commands)}>
          {commands ? <><Sparkles />{title}</> : <><Terminal /> Terminal · Ctrl K</>}
        </button>
      </div>
    </dialog>
  </>;
}
