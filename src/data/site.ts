export const GH = "https://github.com/prethul";
export const LI = "https://www.linkedin.com/in/dipto-howlader-prethul-603808333/";
export const EMAIL = "howladerdipto18@gmail.com";
export type Cat = "Generative AI" | "Machine Learning" | "Deep Learning" | "AI Automation";
export interface Project { title: string; cat: Cat; desc: string; stack: string[]; repo: string; live?: string }
export const projects: Project[] = [
  { title: "AI-Powered Document Intelligence System", cat: "Generative AI", repo: "https://github.com/prethul/AI-Powered-Document-Intelligence-System",
    desc: "Enterprise document intelligence platform that ingests invoices and business files, extracts and validates structured data, detects duplicates, verifies records across documents, and supports hybrid semantic search.",
    stack: ["Next.js", "React", "TypeScript", "FastAPI", "Python", "SQLAlchemy", "Alembic", "Celery", "Redis", "PostgreSQL", "Supabase", "Drizzle ORM", "Gemini", "Google Document AI", "OCR", "Hybrid Search", "Docker", "Docker Compose"] },
  { title: "AI-Powered LinkedIn Post Generator", cat: "Generative AI", repo: "https://github.com/prethul/AI-Powered-LinkedIn-Post-Generator",
    desc: "Generates polished, professional LinkedIn posts from a topic using an AI-powered content generation workflow.",
    stack: ["Python", "LangChain", "LLM APIs", "Prompt Engineering"] },
  { title: "Promptica-AI — Multi-Agent Research System", cat: "Generative AI", repo: "https://github.com/prethul/AI-Powered-Multi-Agent-Research-System",
    desc: "Four LLM agents work in sequence: search (Tavily), reader, writer and critic, producing a reviewed research report through a Streamlit UI.",
    stack: ["LangChain", "Gemini", "Tavily", "Streamlit"] },
  { title: "Medi-Hub — AI Healthcare Booking", cat: "AI Automation", repo: "https://github.com/prethul/Medi-Hub-AI-Automated-Booking-System",
    desc: "AI symptom-checker chat before booking; confirmed appointments are logged to Google Sheets and confirmed by Gmail, all on an n8n backend.",
    stack: ["n8n", "OpenAI/Gemini", "Google Sheets", "Gmail"] },
  { title: "Piku — AI Shop Order Automation", cat: "AI Automation", repo: "https://github.com/prethul/Piku-AI-shop-order-processing-automation-using-n8n-",
    desc: "n8n automation that parses, organizes and routes incoming shop orders with AI, removing manual order handling.",
    stack: ["n8n", "LLM APIs", "Webhooks"] },
  { title: "NLP Text Summarizer", cat: "Deep Learning", repo: "https://github.com/prethul/NLP-Project-Text-summarizer-",
    desc: "Summarization web app using a fine-tuned Hugging Face T5 model (PyTorch) served by FastAPI, deployed on Render.",
    stack: ["PyTorch", "T5", "FastAPI", "Render"] },
  { title: "Titanic Survival Prediction", cat: "Machine Learning", repo: "https://github.com/prethul/Titanic-Prediction",
    desc: "Cleaned and engineered features, compared several classifiers, and deployed the result as a live web app.",
    stack: ["Python", "Pandas", "Scikit-learn"] },
  { title: "NYC Predictor", cat: "Machine Learning", repo: "https://github.com/prethul/NYC-Predictor",
    desc: "Predictive model on NYC-related data covering cleaning through evaluation.", stack: ["Python", "Pandas", "NumPy"] },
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
