<div align="center">

# Dipto Howlader Prethul · Portfolio

**AI/ML Engineer · Generative AI Developer**

A bilingual (English / বাংলা), multi-theme portfolio built with Next.js and TypeScript.

[![Live Demo](https://img.shields.io/badge/Live_Demo-diptoprethul.netlify.app-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://diptoprethul.netlify.app/)

![Next.js](https://img.shields.io/badge/Next.js-14-000000?style=flat-square&logo=nextdotjs)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)

<br />

<img src="demos/obsidian.jpg" alt="Portfolio home page in the Obsidian theme" width="100%" />

</div>

## ✨ Features

- **Interactive hero visualization** covering AI, web development and AI security, with pause and play controls
- **Ask Dipto assistant** that answers questions about skills, experience and projects from a local index. It needs no API key, and uses the browser's built-in AI model for English questions when one is available
- **Command terminal** for quick navigation (`Ctrl + K` / `Cmd + K`, then `cd /projects`)
- **English and Bangla** language toggle
- **Four themes:** Obsidian, Nova, Paper and Mint
- **Project showcase** with category filters, cover images and tech stacks
- **Live GitHub activity** from the public GitHub API, with a project list as fallback
- **Contact form** that opens a pre-filled email draft, so no backend is needed
- **Responsive layout** with a skip-to-content link

## 🎨 Themes

| Obsidian | Nova |
|:---:|:---:|
| ![Obsidian theme](demos/obsidian.jpg) | ![Nova theme](demos/nova.jpg) |
| **Paper** | **Mint** |
| ![Paper theme](demos/paper.jpg) | ![Mint theme](demos/mint.jpg) |

<details>
<summary><b>More screenshots</b></summary>

<br />

**Ask Dipto assistant**

![Ask Dipto assistant](demos/assistant.jpg)

**Project showcase**

![Project showcase](demos/showcase.jpg)

**Mobile view**

<p>
  <img src="demos/obsidian-mobile.jpg" alt="Obsidian theme on mobile" width="24%" />
  <img src="demos/nova-mobile.jpg" alt="Nova theme on mobile" width="24%" />
  <img src="demos/paper-mobile.jpg" alt="Paper theme on mobile" width="24%" />
  <img src="demos/mint-mobile.jpg" alt="Mint theme on mobile" width="24%" />
</p>

</details>

## 🧰 Tech Stack

| Area | Tools |
|---|---|
| Framework | Next.js 14 (App Router), React 18 |
| Language | TypeScript |
| Styling | Tailwind CSS, CSS Modules, custom CSS |
| Graphics | Canvas 2D, SVG, CSS animations |
| Icons and fonts | Lucide React, Manrope, Hind Siliguri |
| Hosting | Netlify |

## 🚀 Getting Started

**Requirements:** Node.js 18.17 or newer, and npm.

```bash
git clone https://github.com/prethul/My_Portfolio.git
cd My_Portfolio
npm ci
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). No environment variables are required.

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |

## 📂 Project Structure

```text
My_Portfolio/
├── demos/               # README screenshots
├── public/              # Images and resume.pdf
├── src/
│   ├── app/             # Routes, layout and global styles
│   ├── components/      # UI, visualizations and assistant
│   └── data/
│       ├── site.ts              # Projects, skills, experience and links
│       └── skillDescriptions.ts # Skill details
├── next.config.js
├── tailwind.config.ts
└── package.json
```

## ✏️ Updating the Content

Most content lives in [`src/data/site.ts`](src/data/site.ts). Edit it to add a project, skill or experience entry, or to change the social links. To update the CV, replace `public/resume.pdf`.

## 💼 Featured Work

| Project | What it does |
|---|---|
| [AI-Powered Document Intelligence System](https://github.com/prethul/AI-Powered-Document-Intelligence-System) | Extracts, validates and searches data from invoices and business files |
| [Let's ConnectBD](https://github.com/prethul/Let-s-ConnectBD) ([live](https://anonymous-real-time-random-chat-pla.vercel.app/)) | Anonymous real-time chat platform |
| [P8P: Bangla Automated Tool](https://github.com/prethul/p8p-BanglaAutomated-Tool) | Visual, node-based workflow automation |
| [Medi-Hub](https://github.com/prethul/Medi-Hub-AI-Automated-Booking-System) | AI healthcare appointment booking on n8n |
| [NLP Text Summarizer](https://github.com/prethul/NLP-Project-Text-summarizer-) | Fine-tuned T5 summarization served with FastAPI |

## 📫 Contact

- **Email:** [howladerdipto18@gmail.com](mailto:howladerdipto18@gmail.com)
- **LinkedIn:** [Dipto Howlader Prethul](https://www.linkedin.com/in/dipto-howlader-prethul-603808333/)
- **GitHub:** [@prethul](https://github.com/prethul)

---

<div align="center">

If you like this portfolio, consider giving the repo a ⭐

</div>
