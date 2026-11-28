import PageHead from "@/components/PageHead";
import Reveal from "@/components/Reveal";
const facts = ["AI/ML enthusiast and aspiring AI Engineer pursuing a Bachelor's degree in Computer Science and Engineering","Passionate about Artificial Intelligence, Machine Learning, Deep Learning and Generative AI","Builds practical AI-powered applications and intelligent systems","Develops LLM applications, chatbots, AI automation workflows and data-driven solutions"];
export default function About() {
  return (<><PageHead eyebrow="About" title="Who I am" sub="Final-year CSE student focused on AI/ML engineering, taking projects from raw data to deployed, working products." />
    <section className="sec"><ul className="grid gap-4 sm:grid-cols-2">{facts.map((f, i) => (
      <Reveal key={f} delay={i * 80}><li className="card text-sm leading-relaxed">{f}</li></Reveal>))}</ul></section></>);
}
