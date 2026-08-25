# ⚡ GitProfile — Next-Generation GitHub Profile README Generator

GitProfile is an open-source, intelligent web application for generating high-impact, personalized GitHub profile READMEs. It replaces tedious manual form-filling with automated GitHub analysis, optional resume parsing, conflict resolution, zero-hallucination AI synthesis, and a 3-panel live Markdown builder.

---

## ✨ Key Features

- 🔍 **Automated GitHub Intelligence**: Deep analysis of public repositories, language distribution, stars, commit velocity, and topics to fingerprint specialization.
- 📄 **Intelligent Resume Fusion**: Upload PDF, DOCX, or TXT resumes to extract verified work experience and academic credentials with confidence metrics.
- ⚖️ **Discrepancy & Conflict Resolution**: Interactive UI resolving title and headline differences between GitHub and resumes.
- 🎯 **Zero-Hallucination AI**: Server-side Gemini 3.7 Flash models synthesize developer narratives strictly grounded in verified facts.
- 🎨 **8 Curated Visual Archetypes**: Minimal, Modern Developer, Recruiter Focus, Open Source Champion, AI/ML Specialist, Full Stack Master, Creative, and Terminal CLI.
- 📊 **Dynamic GitHub Stats**: Live commit streaks, top languages, trophy cabinets, profile views, and contribution graphs.
- 🛠️ **3-Panel Desktop Studio**: Reorder, toggle, duplicate, customize, and regenerate sections with undo/redo (`Cmd+Z`) and Command Palette (`Cmd+K`).
- 🚀 **1-Click GitHub Publishing**: Unified diff preview and direct commit to `{username}/{username}` profile repositories.
- 🔒 **Privacy First**: In-memory resume processing, client-side persistence, and 1-click data clearance.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ or 20+
- npm or pnpm or yarn

### Installation
```bash
# Clone the repository
git clone https://github.com/thepratik4/github-profile-generator.git
cd github-profile-generator

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛠️ Architecture & Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4
- **Animation**: Motion (`motion/react`)
- **Icons**: Lucide React
- **Markdown & HTML**: React-Markdown, Remark-GFM, Rehype-Raw
- **AI SDK**: `@google/genai` (Gemini 3.7 Flash)
- **Types**: Full TypeScript type safety with strict data normalization

---

## 📄 License
MIT License. See [LICENSE](LICENSE) for details.
