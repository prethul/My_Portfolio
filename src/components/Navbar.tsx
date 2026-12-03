"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
const links = [["Home","/"],["About","/about"],["Skills","/skills"],["Projects","/projects"],["Experience","/experience"],["Education","/education"],["CV","/cv"],["Contact","/contact"]];
export default function Navbar() {
  const path = usePathname(); const [open, setOpen] = useState(false); const [scrolled, setScrolled] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);
  useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 18); onScroll(); window.addEventListener("scroll", onScroll, { passive: true }); return () => window.removeEventListener("scroll", onScroll); }, []);
  return (<header className={`sticky top-0 z-50 border-b transition-colors duration-300 ${scrolled ? "border-accent/15 bg-bg/90 shadow-[0_10px_40px_rgba(0,0,0,.18)]" : "border-white/[.08] bg-bg/65"} backdrop-blur-2xl`}>
    <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-8">
      <Link href="/" className="navbar-brand font-serif text-xl">Prethul<span className="text-accent">.</span></Link>
      <div className="hidden gap-5 text-sm xl:gap-6 lg:flex">{links.map(([l, h]) => (
        <Link key={h} href={h} aria-current={path === h ? "page" : undefined} className={`relative py-2 transition hover:text-accent ${path === h ? "text-accent" : "text-mute"}`}>{l}</Link>))}</div>
      <div className="flex items-center gap-2">
        <a href="/resume.pdf" download className="btn bg-gradient-to-r from-accent to-gold !px-3 !py-2 text-xs text-bg sm:!px-4 sm:text-sm">Resume</a>
        <button className="rounded-lg p-2 transition hover:bg-white/5 lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={22}/> : <Menu size={22}/>}</button></div></nav>
    {open && <div className="mobile-menu flex max-h-[calc(100vh-4rem)] flex-col gap-1 overflow-y-auto border-t border-white/10 bg-panel/95 px-4 py-4 shadow-2xl backdrop-blur-xl lg:hidden">{links.map(([l, h]) => (
      <Link key={h} href={h} aria-current={path === h ? "page" : undefined} className={`rounded-lg px-3 py-3 ${path === h ? "bg-accent/[.08] text-accent" : "text-mute hover:bg-white/[.04] hover:text-ink"}`}>{l}</Link>))}</div>}
  </header>);
}
