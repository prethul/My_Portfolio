"use client"
import Link from "next/link"
import {usePathname} from "next/navigation"
import {useEffect,useRef,useState} from "react"
import {Menu,X,Sun,Moon,ArrowUp,ArrowUpRight,Github,Linkedin,Mail,Download} from "lucide-react"
import {EMAIL,GH,LI} from "@/data/site"
import {usePrefs} from "./Preferences"

const routes=[["/","Home","হোম"],["/projects","Work","কাজ"],["/about","About","পরিচিতি"],["/contact","Contact","যোগাযোগ"],["/skills","Skills","দক্ষতা"],["/experience","Experience","অভিজ্ঞতা"],["/education","Education","শিক্ষা"],["/cv","Resume","জীবনবৃত্তান্ত"]]
function Brand(){return <Link href="/" className="brand"><img src="/icon.svg" alt="" width="38" height="38"/>Dipto</Link>}
export function Socials(){
const {t}=usePrefs()
return <div className="social"><a href={GH} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href={LI} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href={"mailto:"+EMAIL} aria-label={t("Email","ইমেইল")}><Mail/></a></div>}
export function Resume(){const {t}=usePrefs();return <a href="/resume.pdf" download className="btn"><Download/>{t("Download CV","সিভি ডাউনলোড")}</a>}
export default function Navbar(){
const path=usePathname(),{bn,light,t,toggleLanguage,toggleTheme}=usePrefs()
const [open,setOpen]=useState(false),trigger=useRef<HTMLButtonElement>(null)
useEffect(()=>setOpen(false),[path])
const active=routes.findIndex(([url])=>url===path)
const links=routes.map(([url,en,b])=><Link key={url} href={url} aria-current={url===path?"page":undefined} onClick={()=>setOpen(false)}>{t(en,b)}</Link>)
return <header onKeyDown={e=>{if(open&&e.key==="Escape"){setOpen(false);trigger.current?.focus()}}} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)}}>
<nav><Brand/><div className="tabs">{active>=0&&active<4&&<i style={{transform:"translateX("+active*100+"%)"}}/>}{links.slice(0,4)}</div>
<div className="tools"><button className="language" onClick={toggleLanguage} aria-label={t("Switch to Bangla","ইংরেজিতে দেখুন")}><span className={!bn?"chosen":""}>EN</span><span className={bn?"chosen":""}>BN</span></button>
<button className="theme" onClick={toggleTheme} aria-label={light?t("Dark mode","ডার্ক মোড"):t("Light mode","লাইট মোড")}>{light?<Moon/>:<Sun/>}</button>
<Link className="btn primary" href="/cv">{t("Resume","জীবনবৃত্তান্ত")}<ArrowUpRight/></Link>
<button ref={trigger} className="menu" aria-expanded={open} aria-controls="mobile" aria-label={t("Menu","মেনু")} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div></nav>
<div id="mobile" className={open?"expanded":""}>{links}</div></header>}
export function Footer(){const {t}=usePrefs()
return <footer className="wrap"><div className="row"><Brand/><Socials/></div><div className="footlinks">{routes.map(([url,en,b])=><Link href={url} key={url}>{url==="/projects"?t("Projects","প্রকল্প"):t(en,b)}</Link>)}<a href={"mailto:"+EMAIL}>{EMAIL}</a></div><div className="row"><small>© {new Date().getFullYear()} Dipto Howlader Prethul</small><a href="#top">{t("Back to top","উপরে ফিরুন")} <ArrowUp/></a></div></footer>}
