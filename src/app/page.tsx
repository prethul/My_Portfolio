import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, Github, Linkedin,
  Mail, MapPin, Workflow, Code2, Sparkles, Download,
} from "lucide-react";
import Typewriter from "@/components/Typewriter";
import Spot from "@/components/Spot";
import Reveal from "@/components/Reveal";
import Magnetic from "@/components/Magnetic";
import { EMAIL, GH, LI, projects } from "@/data/site";

const tech = ["Python", "PyTorch", "LangChain", "Gemini", "OpenAI", "n8n", "FastAPI", "Streamlit", "Pandas", "NumPy", "Hugging Face", "Git"];
const floatingSkills = [
  { label: "Python", className: "hero-badge hero-badge-1" },
  { label: "PyTorch", className: "hero-badge hero-badge-2" },
  { label: "Deep Learning", className: "hero-badge hero-badge-3" },
  { label: "LangChain", className: "hero-badge hero-badge-4" },
  { label: "Generative AI", className: "hero-badge hero-badge-5" },
  { label: "RAG", className: "hero-badge hero-badge-6" },
  { label: "FastAPI", className: "hero-badge hero-badge-7" },
  { label: "SQL", className: "hero-badge hero-badge-8" },
];
const tiles = [
  ["About", "/about", "Who I am and what I build"],
  ["Skills", "/skills", "Tools and technologies I use"],
  ["Projects", "/projects", "AI, ML and automation work"],
  ["Experience", "/experience", "Teaching and leadership"],
  ["Education", "/education", "Academics and learning"],
  ["CV", "/cv", "View and download my resume"],
];
const focusAreas = [
  { icon: BrainCircuit, title: "Applied AI", description: "LLM applications, prompt design and multi-agent workflows built around practical use cases." },
  { icon: Code2, title: "Machine learning", description: "Thoughtful data preparation, feature engineering and model evaluation from start to finish." },
  { icon: Workflow, title: "Automation", description: "Connecting tools and APIs with n8n, webhooks and lightweight backend services." },
];

export default function Home() {
  const featuredProjects = projects.slice(0, 3);

  return (
    <>
      <section className="sec hero-grid grid items-center gap-8 !pt-8 sm:gap-10 sm:!pt-10 lg:min-h-[650px] lg:grid-cols-[1.08fr_.92fr] lg:!pt-14">
        <div className="hero-copy">
          <span className="chip inline-flex items-center gap-2 border-accent/20 bg-accent/[.07] text-ink">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Open to AI/ML opportunities
          </span>
          <p className="mt-7 text-sm font-medium uppercase tracking-[0.32em] text-mute">Hello, I&apos;m</p>
          <h1 className="mt-3 max-w-3xl text-5xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl lg:text-[5.25rem]">
            <span className="hero-name-line">Dipto Howlader</span>
            <span className="hero-last-name">Prethul</span>
          </h1>
          <p className="mt-5 text-lg font-medium text-accent sm:text-xl">AI/ML Engineer <span className="text-mute">|</span> Generative AI Developer <span className="text-mute">|</span> LangChain &amp; LangGraph</p>
          <p className="mt-5 max-w-xl text-base leading-8 text-mute">
            I build practical intelligent systems with machine learning, LLM applications and automation—turning ambitious ideas into useful working products.
          </p>
          <p className="mt-4 flex items-center gap-2 text-sm text-mute"><MapPin size={15} className="text-accent" />Bangladesh · Currently exploring <span className="text-ink"><Typewriter /></span></p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic><Link href="/projects" className="btn btn-primary">Explore My Projects <ArrowRight size={17} /></Link></Magnetic>
            <Magnetic><a href="/resume.pdf" download className="btn border border-white/15 bg-white/[.03] hover:border-accent/60"><Download size={16} />Download My CV</a></Magnetic>
          </div>
          <div className="mt-7 flex items-center gap-5 text-mute">
            <a href={GH} target="_blank" rel="noreferrer" aria-label="GitHub" className="social-link"><Github size={20} /></a>
            <a href={LI} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="social-link"><Linkedin size={20} /></a>
            <span className="h-4 border-l border-white/15" />
            <a href="#featured-work" className="inline-flex items-center gap-2 text-xs transition hover:text-ink">Scroll to explore <ArrowDown size={14} className="animate-bounce" /></a>
          </div>
        </div>
        <div className="hero-visual" aria-label="Portrait with AI and machine learning skills">
          <div className="portrait-glow" />
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="portrait-frame">
            <Image src="/profile.png" alt="Dipto Howlader Prethul" width={520} height={520} priority sizes="(max-width: 768px) 80vw, 430px" className="portrait-image" />
            <div className="portrait-status"><span /><div><b>Building with AI</b><small>ML · LLMs · Automation</small></div></div>
          </div>
          {floatingSkills.map((skill) => <div key={skill.label} className={skill.className}><Sparkles size={12} />{skill.label}</div>)}
        </div>
      </section>

      <section id="featured-work" className="sec scroll-mt-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-accent">Selected work</p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl">Ideas turned into projects.</h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-mute">A few projects exploring generative AI, machine learning and useful automation.</p>
          </div>
          <Link href="/projects" className="group inline-flex items-center gap-2 text-sm text-mute transition hover:text-accent">All projects <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.title} delay={index * 90}>
              <Spot className="flex h-full flex-col">
                <span className="text-xs text-accent">{project.cat}</span>
                <h3 className="mt-3 font-serif text-xl leading-snug">{project.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-mute">{project.desc}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((item) => <span key={item} className="chip">{item}</span>)}
                </div>
                <a href={project.repo} target="_blank" rel="noreferrer" className="mt-5 inline-flex w-fit items-center gap-2 text-xs text-accent hover:text-ink">View repository <ArrowUpRight size={14} /></a>
              </Spot>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="sec !pt-0">
        <div className="mb-8">
          <p className="text-sm font-medium text-accent">What I work on</p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl">Curious by nature. Practical by design.</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {focusAreas.map(({ icon: Icon, title, description }, index) => (
            <Reveal key={title} delay={index * 80}>
              <Spot className="h-full">
                <span className="inline-flex rounded-xl border border-accent/20 bg-accent/[.07] p-3 text-accent"><Icon size={21} /></span>
                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">{description}</p>
              </Spot>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="sec !pt-0">
        <div className="mb-8">
          <p className="text-sm font-medium text-accent">Explore</p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl">A little more about me.</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tiles.map(([title, href, description], index) => (
            <Reveal key={href} delay={index * 60}>
              <Link href={href} className="block h-full">
                <Spot className="group h-full">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-2xl">{title}</h3>
                    <ArrowUpRight className="text-mute transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  </div>
                  <p className="mt-2 text-sm text-mute">{description}</p>
                </Spot>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="sec !pt-0">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-panel via-panel to-accent/[.08] p-7 sm:p-10">
          <div className="relative z-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-medium text-accent">Have a project in mind?</p>
              <h2 className="mt-2 font-serif text-3xl">Let&apos;s build something useful.</h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-mute">I&apos;m open to AI/ML opportunities and thoughtful collaborations. Feel free to get in touch.</p>
            </div>
            <a href={`mailto:${EMAIL}`} className="btn shrink-0 bg-gradient-to-r from-accent to-gold text-bg">Say hello <ArrowRight size={16} /></a>
          </div>
          <div className="pointer-events-none absolute -right-12 -top-20 h-56 w-56 rounded-full bg-accent/10 blur-3xl" />
        </div>
      </section>
    </>
  );
}
