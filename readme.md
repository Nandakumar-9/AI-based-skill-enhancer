# TechNav: AI-Driven Adaptive Learning Platform with Skill Gap Analysis & Career Roadmap Recommendation

[![Next.js](https://img.shields.io/badge/Next.js-15.3.8-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18.3.1-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-green?style=for-the-badge&logo=supabase)](https://supabase.com/)
[![Google Gemini](https://img.shields.io/badge/Google%20Gemini-Flash-orange?style=for-the-badge&logo=google)](https://ai.google.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.1-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)

An intelligent educational platform that empowers learners with personalized career recommendations, dynamic skill-gap diagnostics, customized learning roadmaps, interactive study aids (flashcards and mindmaps), real-time tech news, and a RAG (Retrieval-Augmented Generation) document search assistant.

---

## 🌟 Key Features

### 1. 🧭 AI Career Advisor & Skill Gap Analysis
- Evaluates user interests, existing technical competencies, and learning styles (`visual`, `hands-on`, `reading`, `mix`).
- Recommends the optimal tech career track with an AI-generated justification.
- Performs an automated case-insensitive skill gap analysis categorizing competencies into:
  - **Possessed Skills**: What the user already knows.
  - **Missing Skills**: Priority competencies required to succeed in the recommended path.
- Stores historical assessments and tracks continuous growth over time.

### 2. 🗺️ Personalized Learning Roadmaps
- Generates milestone-driven, interactive learning roadmaps tailored to the student's background and career goals.
- Provides 27 curated tech domain syllabi (Web Development, DevOps, Machine Learning, Cloud, Cybersecurity, System Design, etc.).
- Direct access to vetted learning resources: documentation, YouTube tutorials, industry courses, and practical project suggestions.

### 3. 📚 RAG-Powered AI Summarizer & Document Assistant
- Upload PDFs or paste lecture notes/articles.
- Extracts clean text using `pdfjs-dist` and OCR (`tesseract.js`).
- Generates structured summaries with key takeaways.
- **Semantic Vector Storage**: Embeds documents into a 1536-dimensional vector space using Hugging Face sentence transformers (`all-MiniLM-L6-v2`) and stores them in Supabase via `pgvector`.
- **Context-Aware Document Q&A**: Answers natural language questions grounded strictly in the user's uploaded materials with source attribution and similarity scores using Google Gemini.

### 4. 🧠 Interactive Learning Tools (Flashcards & Mindmaps)
- **Concept Mindmap Generator**: Transforms topics or uploaded documents into hierarchical node-edge graph visualizations using interactive canvas layouts.
- **AI Flashcards**: Generates front/back active recall flashcards from any document or syllabus topic.
- **Interactive Quizzes**: Generates multiple-choice quizzes with instant grading, explanations, and time tracking.

### 5. 📊 Real-Time Analytics & Progress Dashboard
- Unified profile dashboard tracking total quizzes taken, average score, high score, and performance trends (`improving`, `stable`, `declining`).
- Automated PostgreSQL database triggers calculate rolling analytics upon quiz submission without client-side race conditions.
- Skill gap tracking visualizing cumulative competencies across assessment sessions.

### 6. 📰 Techie - Live Tech News Bot
- Conversational AI bot delivering real-time news across emerging tech, AI breakthroughs, software development, and cloud computing.

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    User["Student / Learner (Web Client)"]
    
    subgraph Frontend ["Next.js 15 App Router"]
        UI["React 18 UI (Tailwind CSS + Radix UI)"]
        ClientActions["Server Actions & API Routes"]
    end
    
    subgraph AI_Engine ["AI & Orchestration Layer"]
        Genkit["Google Genkit Framework"]
        Gemini["Google Gemini (gemini-1.5-flash / 2.5-flash)"]
        HuggingFace["Hugging Face Inference (all-MiniLM-L6-v2)"]
        LangChain["LangChain Community Vector Store"]
    end
    
    subgraph Database ["Supabase PostgreSQL Backend"]
        Auth["Supabase Auth (auth.users)"]
        RLS["Row Level Security (RLS)"]
        Tables[("career_advisor_responses\nuser_analytics\nquiz_scores")]
        VectorStore[("documents (pgvector 1536-dim)")]
        Triggers["update_user_quiz_analytics Trigger"]
    end
    
    User --> UI
    UI --> ClientActions
    ClientActions --> Genkit
    ClientActions --> LangChain
    Genkit --> Gemini
    LangChain --> HuggingFace
    LangChain --> VectorStore
    ClientActions --> Auth
    ClientActions --> Tables
    Tables --> Triggers
```

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | [Next.js 15.3.8](https://nextjs.org/) (App Router, Turbopack) |
| **Frontend** | [React 18.3.1](https://react.dev/), [Tailwind CSS 3.4.1](https://tailwindcss.com/), [Framer Motion](https://www.framer.com/motion/) |
| **UI Components** | [Radix UI](https://www.radix-ui.com/), [Lucide React](https://lucide.dev/), [Recharts](https://recharts.org/) |
| **Database & Auth** | [Supabase](https://supabase.com/) (PostgreSQL, Row Level Security, Auth Helpers) |
| **Vector Engine** | [pgvector](https://github.com/pgvector/pgvector) (1536-dim cosine similarity search) |
| **AI Framework** | [Google Genkit 1.13](https://firebase.google.com/docs/genkit), [LangChain 0.3](https://js.langchain.com/) |
| **AI Models** | [Google Gemini](https://ai.google.dev/) (`gemini-2.5-flash`), [Hugging Face](https://huggingface.co/) (`all-MiniLM-L6-v2`) |
| **Document Processing**| `pdfjs-dist 5.4`, `tesseract.js 6.0` (OCR) |
| **Deployment** | [Vercel](https://vercel.com/) / [Firebase App Hosting](https://firebase.google.com/docs/app-hosting) |

---

## 📁 Repository Structure

```
├── docs/                         # Architecture blueprints and design specifications
├── public/                       # Static media, icons, and worker scripts (pdf.worker)
├── src/
│   ├── ai/                       # AI flows and prompt definitions
│   │   ├── flows/                # Genkit flows (advisor, roadmap, summarizer, quizzes)
│   │   ├── dev.ts                # Genkit local development server
│   │   └── genkit.ts             # Genkit client & plugin setup
│   ├── app/                      # Next.js App Router pages and REST API routes
│   │   ├── api/                  # API endpoints (chat, query-documents, store-document)
│   │   ├── auth/                 # OAuth authentication and callback handlers
│   │   ├── career-paths/         # Career tracks & role exploration
│   │   ├── dashboard/            # Student analytics & metrics overview
│   │   ├── domain/[slug]/        # Dynamic pages for 27 curated tech domains
│   │   ├── flashcardandmindmaps/ # Active recall & mindmap tools
│   │   ├── summarizer/           # RAG document ingestion & semantic Q&A
│   │   ├── actions.ts            # Next.js Server Actions for AI execution
│   │   ├── layout.tsx            # Global app layout & navigation
│   │   └── page.tsx              # Landing page
│   ├── components/               # Modular UI components (cards, mindmap, dialogs, charts)
│   ├── hooks/                    # Custom React hooks (mindmap layout, mobile detection)
│   └── lib/                      # Core libraries, static datasets & Supabase clients
│       ├── career-paths.ts       # 7 curated tech career paths
│       ├── database.ts           # Client-side Supabase CRUD & analytics helpers
│       ├── database-server.ts    # SSR cookie-aware database queries
│       ├── database.types.ts     # TypeScript database schema definitions
│       ├── domains.ts            # 27 curated tech domains dataset
│       ├── rag-service.ts        # RAG retrieval and answer generation
│       ├── tools.ts              # 36 developer tools & resources catalog
│       └── vector-store.ts       # pgvector document storage & similarity search
├── supabase/
│   └── migrations/               # PostgreSQL migrations & RLS policies
│       ├── 001_create_career_advisor_tables.sql
│       ├── 002_create_quiz_scores_table.sql
│       └── 20241218_create_documents_table.sql
├── DATABASE_SETUP.md             # Detailed guide for setting up database tables
├── QUIZ_SCORES_SETUP.md          # Guide for configuring quiz analytics triggers
├── RAG_SETUP.md                  # pgvector & semantic retrieval setup guide
├── PRODUCTION_SETUP.md           # OAuth, Supabase & deployment instructions
├── next.config.ts                # Next.js build configuration
├── package.json                  # Dependencies and scripts
└── vercel.json                   # Production headers & serverless timeout limits
```

---

## 🗄️ Database Schemas & Migrations

The database consists of four primary tables running on PostgreSQL with Row Level Security:

1. **`career_advisor_responses`**: Stores individual career assessment results, user interests, selected learning style, recommended path, and possessed vs. missing skills JSON.
2. **`user_analytics`**: Cumulative metrics per learner (total sessions, preferred learning style, top interests, aggregated skill gaps, quiz metrics).
3. **`quiz_scores`**: Logs quiz submissions with topic, total questions, correct answers, percentage, and duration. An `AFTER INSERT` database trigger updates `user_analytics` in real-time.
4. **`documents`**: Ingested study materials with `vector(1536)` embeddings for semantic similarity queries via the `match_documents` stored procedure.

To execute the migrations, copy the SQL files from `supabase/migrations/` into your Supabase SQL Editor in numerical order.

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: `v20.x` or higher
- **Package Manager**: `npm`
- **Supabase Account**: A Supabase project with database & authentication enabled
- **Google AI Studio**: A Gemini API Key ([Get API Key](https://aistudio.google.com/))

### 1. Clone the Repository
```bash
git clone https://github.com/Nandakumar-9/AI-DRIVEN-ADAPTIVE-LEARNING-PLATFORM-WITH-SKILL-GAP-ANALYSIS-AND-CAREER-ROADMAP-RECOMMENDATION.git
cd AI-DRIVEN-ADAPTIVE-LEARNING-PLATFORM-WITH-SKILL-GAP-ANALYSIS-AND-CAREER-ROADMAP-RECOMMENDATION
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the root directory:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Google Gemini API
GEMINI_API_KEY=your_gemini_api_key

# Optional: Hugging Face (for custom embedding rate limits)
HUGGINGFACEHUB_API_KEY=your_huggingface_key

# Optional: Live News Feed
NEWS_API_KEY=your_news_api_key
```

### 4. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) in your browser to view the platform.

### 5. Run Genkit AI Studio (Optional)
To test and inspect AI flows interactively:
```bash
npm run genkit:dev
```

---

## 🚢 Deployment

### Deploying to Vercel
1. Push your code to your GitHub repository.
2. Import the repository in [Vercel](https://vercel.com/).
3. Add the environment variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `GEMINI_API_KEY`, `SUPABASE_SERVICE_ROLE_KEY`).
4. Set the OAuth callback redirect in Supabase Dashboard: `https://your-app.vercel.app/auth/callback`.
5. Deploy.

---

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
