import PageHead from "@/components/PageHead";
import Reveal from "@/components/Reveal";
const facts = ["AI/ML enthusiast and aspiring AI Engineer pursuing a Bachelor's degree in Computer Science and Engineering","Passionate about Artificial Intelligence, Machine Learning, Deep Learning and Generative AI","Builds practical AI-powered applications and intelligent systems","Develops LLM applications, chatbots, AI automation workflows and data-driven solutions"];
export default function About() {
  return (<><PageHead eyebrow="About" title="Who I am" sub="Final-year CSE student focused on AI/ML engineering, taking projects from raw data to deployed, working products." />
    <section className="sec"><div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr] lg:items-stretch">
      <Reveal><div className="card relative flex min-h-[300px] flex-col justify-end overflow-hidden bg-gradient-to-br from-cyan-400/[.08] via-panel to-violet-500/[.12]"><div className="absolute -right-16 -top-16 h-48 w-48 rounded-full border border-accent/20 shadow-[0_0_80px_rgba(103,232,249,.16)]" /><div className="absolute right-8 top-8 h-24 w-24 rounded-full border border-violet/30" /><p className="section-kicker">01 / mindset</p><h2 className="mt-3 max-w-xs font-serif text-3xl">Curious enough to explore. Practical enough to ship.</h2></div></Reveal>
      <ul className="grid gap-4 sm:grid-cols-2">{facts.map((f, i) => (
        <Reveal key={f} delay={i * 80}><li className="card flex items-start gap-3 text-sm leading-relaxed"><span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-accent shadow-[0_0_12px_#67e8f9]" />{f}</li></Reveal>))}</ul>
    </div></section></>);
}
