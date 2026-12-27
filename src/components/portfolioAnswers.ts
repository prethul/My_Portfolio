import { EMAIL, projects, experience, skills } from "@/data/site";

type Model = {
  availability(): Promise<string>;
  create(): Promise<{prompt(text: string): Promise<string>; destroy(): void}>;
};

export async function answer(query: string, bn: boolean) {
  const records = [
    ["about who dipto prethul introduction education university study degree পরিচয় পড়াশোনা কে", "/about",
      bn ? "দীপ্ত হাওলাদার পৃথুল উত্তরা বিশ্ববিদ্যালয়ের কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং বিভাগের শেষ বর্ষের শিক্ষার্থী।"
        : "Dipto Howlader Prethul studies Computer Science and Engineering at Uttara University in Bangladesh and builds AI and web applications."],
    ["contact email hire hiring availability reach যোগাযোগ ইমেইল", "/contact",
      (bn ? "AI/ML নিয়ে কাজের জন্য যোগাযোগ করুন " : "Dipto is open to AI/ML opportunities. Email ") + EMAIL],
    ["experience job roles teaching teacher instructor অভিজ্ঞতা শিক্ষকতা", "/experience",
      experience.map(e => e.role + " — " + e.org).join("\n")],
    ["skills skill tools technologies stack languages দক্ষতা প্রযুক্তি", "/skills",
      Object.entries(skills).map(([group, list]) => group + " — " + list.join(", ")).join("\n")],
    ["work project projects portfolio built কাজ প্রকল্প প্রজেক্ট", "/projects",
      projects.map(p => p.title).join("\n")],
    ["resume cv download সিভি জীবনবৃত্তান্ত", "/cv", bn ? "জীবনবৃত্তান্ত দেখুন বা ডাউনলোড করুন।" : "View or download Dipto’s résumé."],
    ...projects.map(p => [[p.title, p.cat, p.cover?.alt[0]].join(" "), "/projects", p.title + " — " + p.desc + "\n" + p.stack.join(", ")]),
  ];
  const words = (s: string) => new Set(s.toLowerCase().match(/[\p{L}\p{M}\d]+/gu));
  const terms = [...words(query)].filter(w => w.length > 1 && !/^(what|is|the|of|do|does|are|you|he|and|his|your|for|to|in|can|how|tell|me|about|dipto|prethul)$/.test(w));
  const docs = records.map(([tags, href, text]) => ({tags: words(tags), body: words(text), href, text, score: 0}));
  // Rare terms such as repository names outweigh common technology names.
  for (const term of terms) {
    const hits = docs.filter(d => d.tags.has(term) || d.body.has(term));
    const weight = Math.log(1 + docs.length / (1 + hits.length));
    for (const d of hits) d.score += weight * (d.tags.has(term) ? 2 : 1);
  }
  const best = docs.sort((a, b) => b.score - a.score)[0];
  const local = best.score ? best : /who|about|dipto|prethul/i.test(query)
    ? {href: "/about", text: records[0][2]}
    : {href: "", text: bn ? "এই তথ্যটি পাইনি। দক্ষতা, অভিজ্ঞতা বা কোনো প্রকল্পের নাম লিখুন।" : "I couldn’t find that. Try a project name, skills, experience or contact."};
  const model = (window as Window & {LanguageModel?: Model}).LanguageModel;
  if (!bn && model && best.score) {
    try {
      if (await model.availability() === "available") {
        const session = await model.create();
        try {
          const context = docs.filter(d => d.score).slice(0,3).map(d => d.text).join("\n");
          const text = await session.prompt(`Answer briefly about Dipto using only these facts. If missing, say so.\n${context}\nQuestion: ${query}`);
          if (text.trim()) return {text, href: local.href, model: true};
        } finally { session.destroy(); }
      }
    } catch { /* The local index works without a browser model. */ }
  }
  return {text: local.text, href: local.href, model: false};
}
