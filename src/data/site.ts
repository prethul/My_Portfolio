import type { StaticImageData } from "next/image";
import finsightCover from "../../public/finsight-ai.webp";
import connectCover from "../../public/lets-connectbd.webp";
import p8pCover from "../../public/p8p-automation.webp";

export const GH = "https://github.com/prethul";
export const LI = "https://www.linkedin.com/in/dipto-howlader-prethul-603808333/";
export const EMAIL = "howladerdipto18@gmail.com";
export type Cat = "Generative AI" | "Machine Learning" | "Deep Learning" | "AI Automation" | "Full-Stack Web Development" | "AI & Automation";
export interface Project {
  title: string;
  cat: Cat;
  desc: string;
  stack: string[];
  repo: string;
  live?: string;
  cover?: {
    src: StaticImageData;
    alt: [string, string];
  };
  preview?: {
    subtitle: [string, string];
    features: [string, string][];
  };
}
export const projects: Project[] = [
  { title: "AI-Powered Document Intelligence System", cat: "Generative AI", repo: "https://github.com/prethul/AI-Powered-Document-Intelligence-System",
    cover: {
      src: finsightCover,
      alt: ["FinSight AI invoice viewer with extraction warnings awaiting review.", "FinSight AI-এর ইনভয়েস ভিউয়ারে তথ্য সংগ্রহের সময় পাওয়া সতর্কতাগুলো পর্যালোচনার অপেক্ষায় রয়েছে।"],
    },
    desc: "Enterprise document intelligence platform that ingests invoices and business files, extracts and validates structured data, detects duplicates, verifies records across documents, and supports hybrid semantic search.",
    stack: ["Next.js", "React", "TypeScript", "FastAPI", "Python", "SQLAlchemy", "Alembic", "Celery", "Redis", "PostgreSQL", "Supabase", "Drizzle ORM", "Gemini", "Google Document AI", "OCR", "Hybrid Search", "Docker", "Docker Compose"] },
  {
    title: "Let's ConnectBD",
    cat: "Full-Stack Web Development",
    repo: "https://github.com/prethul/Let-s-ConnectBD",
    live: "https://anonymous-real-time-random-chat-pla.vercel.app/",
    desc: "An anonymous real-time communication platform that connects strangers across Bangladesh through private conversations, group chats, and anonymous community posts. Built with a focus on simplicity, privacy, and seamless real-time interaction without mandatory registration.",
    stack: ["Next.js", "React", "TypeScript", "Socket.IO", "Tailwind CSS", "Node.js", "Express.js", "Zustand", "Motion", "Prisma", "PostgreSQL"],
    cover: {
      src: connectCover,
      alt: ["Let's ConnectBD homepage with one-to-one and group chat options.", "Let's ConnectBD-এর হোমপেজে একান্তে ও গ্রুপে চ্যাট করার বিকল্প।"],
    },
    preview: {
      subtitle: ["Anonymous Real-Time Chat Platform", "পরিচয় গোপন রেখে রিয়েল-টাইম চ্যাট"],
      features: [
        ["Meet a random stranger for a private chat without signing up.", "নিবন্ধন ছাড়াই অপরিচিত কারও সঙ্গে একান্তে চ্যাট করুন।"],
        ["Join a public group or invite friends to a private room for up to six people.", "উন্মুক্ত গ্রুপে যোগ দিন বা ছয়জনের ব্যক্তিগত রুমে বন্ধুদের আমন্ত্রণ জানান।"],
        ["Post and reply anonymously on the community wall.", "কমিউনিটি ওয়ালে নাম গোপন রেখে পোস্ট করুন ও উত্তর দিন।"],
        ["Switch between Bangla and English or light and dark mode on mobile and desktop.", "মোবাইল ও ডেস্কটপে বাংলা বা ইংরেজি ভাষা এবং লাইট বা ডার্ক মোড বেছে নিন।"],
      ],
    },
  },
  {
    title: "P8P — Bangla Automated Tool",
    cat: "AI & Automation",
    repo: "https://github.com/prethul/p8p-BanglaAutomated-Tool",
    desc: "A visual workflow automation platform that enables users to design, configure, and execute automated workflows through an intuitive node-based interface. It supports event-driven processes, scheduled tasks, and service integrations to simplify repetitive work and improve productivity.",
    stack: ["Next.js", "React Flow", "FastAPI", "Celery", "React", "TypeScript", "Tailwind CSS", "Python", "SQLAlchemy", "SQLite", "PostgreSQL", "Redis", "LangChain", "LangGraph", "OpenAI"],
    cover: {
      src: p8pCover,
      alt: ["P8P workflow connecting a schedule and an AI agent to Telegram and Google Sheets.", "P8P ওয়ার্কফ্লোতে সময়সূচি ও AI এজেন্টের সঙ্গে Telegram এবং Google Sheets-এর সংযোগ।"],
    },
    preview: {
      subtitle: ["Visual Workflow Automation Platform", "ভিজ্যুয়াল ওয়ার্কফ্লো অটোমেশন প্ল্যাটফর্ম"],
      features: [
        ["Drag and connect nodes, add If / Else branches or generate a workflow with AI.", "নোড টেনে এনে যুক্ত করুন, If / Else শর্ত দিন বা AI দিয়ে ওয়ার্কফ্লো তৈরি করুন।"],
        ["Run manually, on a schedule, via webhook or on form submission.", "নিজে চালু করুন বা সময়সূচি, ওয়েবহুক কিংবা ফর্ম জমার মাধ্যমে চালান।"],
        ["Connect AI Agent, HTTP Request, Telegram and Google Sheets nodes.", "AI Agent, HTTP Request, Telegram ও Google Sheets নোড যুক্ত করুন।"],
        ["Track live execution status, inspect run history and restore earlier revisions.", "চলার সময় অগ্রগতি দেখুন, আগের রানগুলো পর্যালোচনা করুন ও পুরোনো সংস্করণ ফিরিয়ে আনুন।"],
      ],
    },
  },
  { title: "Medi-Hub — AI Healthcare Booking", cat: "AI Automation", repo: "https://github.com/prethul/Medi-Hub-AI-Automated-Booking-System",
    desc: "AI symptom-checker chat before booking; confirmed appointments are logged to Google Sheets and confirmed by Gmail, all on an n8n backend.",
    stack: ["n8n", "OpenAI/Gemini", "Google Sheets", "Gmail"] },
  { title: "NLP Text Summarizer", cat: "Deep Learning", repo: "https://github.com/prethul/NLP-Project-Text-summarizer-",
    desc: "Summarization web app using a fine-tuned Hugging Face T5 model (PyTorch) served by FastAPI, deployed on Render.",
    stack: ["PyTorch", "T5", "FastAPI", "Render"] },
  { title: "Mental Health Detector", cat: "Machine Learning", repo: "https://github.com/prethul/Mental-Health-Detector",
    desc: "ML/NLP system that flags possible mental-health indicators in text for low-friction early screening.", stack: ["Python", "NLP"] },
  { title: "Movie Recommendation System", cat: "Machine Learning", repo: "https://github.com/prethul/Movie-Recommendation-system",
    desc: "Content-based recommender suggesting similar movies using feature similarity.", stack: ["Python", "Pandas"] },
];
export const skills: Record<string, string[]> = {
  "AI & Machine Learning": ["Supervised & Unsupervised Learning", "NLP", "Feature Engineering", "Data Preprocessing", "Model Evaluation"],
  "Generative AI & LLMs": ["LangChain", "LangGraph", "RAG", "Multi-Agent Systems", "Google Gemini", "OpenAI", "Prompt Engineering"],
  "Deep Learning": ["PyTorch", "ANN", "CNN", "RNN", "Hugging Face (T5 fine-tuning)"],
  "Programming & Data": ["Python", "NumPy", "Pandas", "Matplotlib", "SQL", "JavaScript"],
  "Backend & Automation": ["FastAPI", "Streamlit", "n8n", "REST APIs", "Webhooks", "Git & GitHub"],
};
export const experience = [
  { role: "Python & ML Instructor", org: "Uttara University Machine Learning Club (UUMLC)", when: "Present",
    desc: "Conducts online classes on Python and machine learning, guiding students from fundamentals to hands-on model building." },
  { role: "Coding Instructor (Remote)", org: "Kishore Coder", when: "Present",
    desc: "Delivers online lessons and helps learners build practical programming skills." },
];
