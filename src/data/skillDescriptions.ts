// Short examples of what each tool or technique does, keyed by its site.ts label.
export const skillDescriptions: Record<string, [string, string]> = {
  "Supervised & Unsupervised Learning": [
    "Predict outcomes from labeled examples or discover groups in unlabeled data.",
    "লেবেলযুক্ত উদাহরণ থেকে পূর্বাভাস দিন বা লেবেলবিহীন ডেটায় মিল খুঁজে দল তৈরি করুন।",
  ],
  NLP: [
    "Extract meaning from text to classify messages or summarize documents.",
    "লেখার অর্থ বিশ্লেষণ করে বার্তা শ্রেণিবদ্ধ করুন বা নথির সারাংশ তৈরি করুন।",
  ],
  "Feature Engineering": [
    "Turn raw inputs such as dates into useful signals like the day of the week.",
    "তারিখের মতো ডেটা থেকে সপ্তাহের দিনের মতো দরকারি বৈশিষ্ট্য বের করুন।",
  ],
  "Data Preprocessing": [
    "Handle missing values and scale numeric inputs before training a model.",
    "মডেল প্রশিক্ষণের আগে অনুপস্থিত মান পূরণ করুন ও সংখ্যাগুলোর স্কেল সমন্বয় করুন।",
  ],
  "Model Evaluation": [
    "Test a model on unseen data and measure where its predictions go wrong.",
    "নতুন ডেটায় মডেল পরীক্ষা করে দেখুন কোথায় পূর্বাভাস ভুল হচ্ছে।",
  ],
  LangChain: [
    "Connect language models with prompts, tools and external data sources.",
    "ভাষা মডেলের সঙ্গে প্রম্পট, টুল ও বাইরের তথ্যসূত্র যুক্ত করুন।",
  ],
  LangGraph: [
    "Map out how agents share state and choose the next step in a workflow.",
    "এজেন্টরা কীভাবে তথ্য ভাগ করে নেবে ও পরবর্তী ধাপ বেছে নেবে তা নির্ধারণ করুন।",
  ],
  RAG: [
    "Retrieve relevant information from documents before generating an AI response.",
    "এআই দিয়ে উত্তর তৈরির আগে নথি থেকে প্রাসঙ্গিক তথ্য খুঁজে নিন।",
  ],
  "Multi-Agent Systems": [
    "Split research, writing and review across agents that share their results.",
    "গবেষণা, লেখা ও পর্যালোচনার কাজ ভাগ করে দিন একাধিক এজেন্টের মধ্যে।",
  ],
  "Google Gemini": [
    "Combine images and text to answer questions about a document.",
    "ছবি ও লেখা একসঙ্গে বিশ্লেষণ করে নথি সম্পর্কে প্রশ্নের উত্তর দিন।",
  ],
  OpenAI: [
    "Use language model APIs to turn unstructured text into structured records.",
    "ভাষা মডেলের API দিয়ে অসংগঠিত লেখা থেকে নির্দিষ্ট কাঠামোয় তথ্য সাজান।",
  ],
  "Prompt Engineering": [
    "Give a model clear instructions and examples to guide the format of its answers.",
    "মডেলকে স্পষ্ট নির্দেশনা ও উদাহরণ দিয়ে উত্তরের কাঠামো নির্ধারণ করুন।",
  ],
  PyTorch: [
    "Build and train neural networks using tensors and automatic differentiation.",
    "টেনসর ও স্বয়ংক্রিয় অন্তরীকরণ দিয়ে নিউরাল নেটওয়ার্ক তৈরি ও প্রশিক্ষণ দিন।",
  ],
  ANN: [
    "Learn complex relationships between inputs and predictions through layers of neurons.",
    "নিউরনের বিভিন্ন স্তর দিয়ে ইনপুট ও পূর্বাভাসের জটিল সম্পর্ক শিখুন।",
  ],
  CNN: [
    "Learn visual patterns in banknote images to help detect counterfeits.",
    "নোটের ছবির বৈশিষ্ট্য শিখে জাল নোট শনাক্ত করতে সহায়তা করুন।",
  ],
  RNN: [
    "Use earlier steps in a sequence to predict the next word or value.",
    "ধারাবাহিক ডেটার আগের ধাপ দেখে পরের শব্দ বা মানের পূর্বাভাস দিন।",
  ],
  "Hugging Face (T5 fine-tuning)": [
    "Adapt a pretrained T5 model to summarize a specific kind of text.",
    "নির্দিষ্ট ধরনের লেখার সারাংশ তৈরির জন্য প্রশিক্ষিত T5 মডেলকে মানিয়ে নিন।",
  ],
  Python: [
    "Automate data processing and build machine learning pipelines.",
    "ডেটা প্রক্রিয়াকরণ স্বয়ংক্রিয় করুন ও মেশিন লার্নিং পাইপলাইন তৈরি করুন।",
  ],
  NumPy: [
    "Calculate statistics and transform large arrays of numbers efficiently.",
    "বড় সংখ্যার অ্যারে নিয়ে দ্রুত পরিসংখ্যান হিসাব ও রূপান্তর করুন।",
  ],
  Pandas: [
    "Clean, join and group tables to answer questions about a dataset.",
    "ডেটা বিশ্লেষণের জন্য টেবিল পরিষ্কার করুন, জুড়ুন ও ভাগ করুন।",
  ],
  Matplotlib: [
    "Plot training curves to compare model performance across epochs.",
    "প্রতিটি ধাপে মডেলের ফলাফল তুলনা করতে প্রশিক্ষণের গ্রাফ আঁকুন।",
  ],
  SQL: [
    "Query related tables and aggregate records into useful summaries.",
    "একাধিক টেবিল থেকে তথ্য খুঁজে রেকর্ডগুলোর সারসংক্ষেপ তৈরি করুন।",
  ],
  JavaScript: [
    "Respond to browser events and update interfaces with data from APIs.",
    "ব্রাউজারে ব্যবহারকারীর কাজ অনুযায়ী API থেকে তথ্য এনে ইন্টারফেস বদলান।",
  ],
  FastAPI: [
    "Serve machine learning models through high-performance APIs.",
    "দ্রুতগতির API দিয়ে মেশিন লার্নিং মডেলের পূর্বাভাস সরবরাহ করুন।",
  ],
  Streamlit: [
    "Turn a Python script into an interactive app for exploring data or testing a model.",
    "ডেটা বিশ্লেষণ বা মডেল পরীক্ষার জন্য পাইথন স্ক্রিপ্ট থেকে ইন্টার‌্যাক্টিভ অ্যাপ বানান।",
  ],
  n8n: [
    "Connect applications and automate repetitive workflows.",
    "বিভিন্ন অ্যাপ সংযুক্ত করে পুনরাবৃত্তিমূলক কাজ স্বয়ংক্রিয় করুন।",
  ],
  "REST APIs": [
    "Let applications read and update resources through standard HTTP requests.",
    "HTTP অনুরোধের মাধ্যমে বিভিন্ন অ্যাপকে তথ্য পড়তে ও বদলাতে দিন।",
  ],
  Webhooks: [
    "Notify another service as soon as an event such as a booking occurs.",
    "বুকিংয়ের মতো কোনো ঘটনা ঘটলেই অন্য সেবাকে স্বয়ংক্রিয়ভাবে জানান।",
  ],
  "Git & GitHub": [
    "Track code changes, review contributions and merge work across branches.",
    "কোডের পরিবর্তন দেখুন, কাজ পর্যালোচনা করুন ও বিভিন্ন ব্রাঞ্চের কাজ একত্র করুন।",
  ],
};
