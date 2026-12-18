import type { Project } from "./types"

// Order is deliberate: strongest and newest first. The terminal `projects` command
// previews the first 3, and the AI context presents them in this order.
export const projects: Project[] = [
  {
    title: "Comic Spot",
    slug: "comic-spot",
    tagline: "localized comics storefront",
    period: "Jul. 2026 - Present",
    description: "Comic Spot, a localized comics storefront at comicspot.co, live in English and Arabic. Checkout revalidates every variant with Shopify, so stale catalog data cannot authorize a purchase. Built on Next.js and Cloudflare Workers with headless Shopify, D1 and R2: cached catalog snapshot with webhook invalidation, a staff inventory pipeline, PKCE customer sessions, and Playwright accessibility and SEO suites across three browsers.",
    technologies: ["NextJS", "TypeScript", "Cloudflare Workers", "Cloudflare D1", "Cloudflare R2", "Shopify", "Drizzle ORM", "Playwright", "TailwindCSS"],
    images: [
      { src: "/Comic Spot/home.png", alt: "Comic Spot home page in English" },
      { src: "/Comic Spot/home-arabic.png", alt: "Comic Spot home page in Arabic, right to left" },
      { src: "/Comic Spot/product.png", alt: "Comic Spot product page" },
      { src: "/Comic Spot/storylines.png", alt: "Comic Spot reading orders page" },
    ],
    github: "#",
    demo: "https://comicspot.co",
    demo_available: true,
    code_available: false,
  },
  {
    title: "Lango",
    slug: "lango",
    tagline: "language-learning app for iOS and Android",
    period: "Aug. 2025 - Present",
    description: "Language-learning app for iOS, Android and iPad, built on comprehensible input: you read stories where about 90% of the words are ones you know, tap the rest to save them, and a lesson path builds its exercises from your word bank. Offline-first on SQLite with a sync layer to Supabase that cut a cold sync from about 156 requests to 29. Seven languages to learn, a six-language UI including Arabic right to left, and a Python NLP service on Fly.io for Japanese, Chinese and Korean. Began as the prototype that won the Stakpak GenAI Hackathon.",
    detailedDescription: "Lango is Ahmed's own language-learning app for iOS, Android and iPad (React Native 0.86, Expo SDK 57, strict TypeScript). It is in pre-launch: not on the App Store or Google Play yet. It teaches through comprehensible input. Learners read stories where about 90% of the words are already in their word bank, tap unknown words to save them with a confidence level from 1 to 5, and follow a lesson path of 21 exercise types (match pairs, sentence building, listening, story cloze, character tracing and more) generated from their own saved words. Seven languages can be learned (English, German, Italian, Spanish, Japanese, Chinese, Korean), the UI is translated into six including Arabic right to left, and each learning language re-themes the app. The app is offline-first: SQLite with a pending-operations queue, incremental pulls with conflict detection, and realtime hints plus silent push for cross-device sync, which cut a cold sync from about 156 requests to about 29. The backend is Supabase (Postgres, Auth, Storage, Realtime, pg_cron) with 25 Deno Edge Functions. Claude Haiku 5.5 (Anthropic) runs only behind Edge Functions, with structured JSON output, per-user quotas, usage metering and a circuit breaker; a golden-set eval harness, graded by Claude Sonnet 5.5, measures how closely candidate models keep to the learner's vocabulary in all seven languages, and showed that light thinking lifted lesson quality from 0.83 to 0.87. A Python FastAPI service on Fly.io splits Japanese (SudachiPy), Chinese (jieba, pypinyin) and Korean (kiwipiepy) text into words and adds readings such as furigana and pinyin. Also: iPad layouts with a sidebar and a two-page reader, an animated Skia splash, Google and Apple sign-in, GDPR account deletion, 328 Jest spec files, Deno and pytest suites, 31 Maestro end-to-end flows and GitHub Actions CI. It grew from the prototype that won the Stakpak GenAI Hackathon in May 2025.",
    technologies: ["React Native", "Expo", "TypeScript", "Supabase", "SQLite", "Python", "FastAPI", "SudachiPy", "Anthropic Claude", "Fly.io"],
    images: [
      { src: "/Lango/stories.png", alt: "Lango on iPhone: the story library and a Japanese story in the reader" },
      { src: "/Lango/reader.png", alt: "Lango reader: tapping a Japanese word to save it, and the word bank with confidence levels" },
      { src: "/Lango/path.png", alt: "Lango lesson path, a multiple-choice exercise and the lesson recap" },
      { src: "/Lango/languages-rtl.png", alt: "Lango's Japanese kana chart, a German story in the German theme, and the word bank in the Arabic right-to-left interface" },
      { src: "/Lango/ipad.png", alt: "Lango on iPad: the two-page story reader" },
    ],
    github: "#",
    demo: "#",
    demo_available: false,
    code_available: false,
    inDevelopment: true,
    statusLabel: "Pre-launch",
    platforms: ["iOS", "Android", "iPadOS"],
    demoLabel: "App Store soon",
    demoTooltip: "Lango isn't on the App Store or Google Play yet.",
  },
  {
    title: "Swipelabs AI CFO and Slack Assistant",
    slug: "swipelabs-ai-cfo",
    period: "Jun. 2025 - Sep. 2025",
    description: "Weekly CFO reporting automated over the QuickBooks API: revenue, burn rate, overdue invoices and natural-language forecasting, delivered by email and Slack. Includes a Financial Health Score weighted by business type, a KPI dashboard with a 'what changed this week' summary, and forecast and budget simulations with overspend alerts. A companion GPT-powered Slack assistant, wired to Trello, ClickUp and Google Calendar, tracks client packages, flags unanswered messages and sends CRM-style follow-up reminders.",
    detailedDescription: "An AI virtual CFO and a Slack assistant built for Swipelabs. The CFO tool syncs invoices, accounts receivable, expenses and cash flow from the QuickBooks API and sends automated weekly digests by email and Slack covering revenue trends, burn rate, overdue invoices and AI insights. A Financial Health Score uses business-type-adjusted weights (burn multiple, margin, runway). Founders can ask finance questions by email and get GPT-powered replies within minutes. A read-only web dashboard shows financial KPIs, trends and a diff-style 'What changed this week?' summary, with forecast simulation, text-based scenario analysis, budget tracking and overspend alerts. The companion GPT-powered Slack app works across direct messages, internal channels and Slack Connect, with real-time pings, sentiment cues and AI-suggested replies. It tracks client packages and onboarding with automatic reminders, integrates with Trello, ClickUp and Google Calendar to compare deliverables against obligations and ping owners of overdue tasks, monitors Slack Connect for unanswered messages, deadlines and client tone, sends CRM-style follow-up nudges to account managers, and produces weekly or on-demand performance reports from time tracking.",
    technologies: ["NextJS", "FastAPI", "Python", "Supabase", "QuickBooks API", "Postmark", "Flask", "Slack API", "Trello API", "ClickUp API", "Google Calendar API", "PostgreSQL", "NLP"],
    images: [
      { src: "/Mini CFO/dashboard 1.png", alt: "Main Dashboard Overview" },
      { src: "/Mini CFO/dashboard 2.png", alt: "Financial KPIs Dashboard" },
      { src: "/Mini CFO/dashboard 3.png", alt: "Analytics Dashboard" },
      { src: "/Mini CFO/AI Assistant in Dashboard.png", alt: "AI Assistant Integration" },
      { src: "/Mini CFO/Balance Sheet.png", alt: "Balance Sheet View" },
      { src: "/Mini CFO/Forecasting.png", alt: "Financial Forecasting Tool" },
      { src: "/Mini CFO/invoices.png", alt: "Invoice Management" },
      { src: "/Mini CFO/transactions.png", alt: "Transaction Overview" },
    ],
    github: "#",
    demo: "#",
    demo_available: false,
    code_available: false,
  },
  {
    title: "GPTube",
    slug: "gptube",
    tagline: "YouTube videos into quizzes, summaries and slides",
    period: "2024",
    description:
      "Graduation project and top-3 finalist at GESAwards Africa 2024: turns YouTube videos into quizzes, summaries and slides. A GPT-powered chatbot answers questions about the video by voice (TTS/STT), generates mock tests, marks answers and builds PowerPoint decks.",
    technologies: ["Microsoft Azure", "Google Cloud", "ReactJS", "Django", "Langchain", "Chroma DB", "RAG", "OpenAI Function Calling"],
    images: [
      { src: "/GPTube/main.png", alt: "Main Page" },
      { src: "/GPTube/question.png", alt: "Question Example" },
      { src: "/GPTube/quiz.png", alt: "Quiz Example" },
      { src: "/GPTube/powerpoint.png", alt: "Presentation Example" },
    ],
    github: "https://github.com/Gallillio/GPTube",
    demo: "#",
    demo_available: false,
    code_available: true,
  },
  {
    title: "ESLSCA University Chatbot",
    slug: "eslsca-university-chatbot",
    tagline: "Times Higher Education Awards Arab World 2024 winner",
    period: "Feb. 2024 - Apr. 2024",
    description:
      "Award-winning admissions chatbot for ESLSCA University, built solo as a student intern. It won Technological/Digital Innovation of the Year at the Times Higher Education Awards Arab World 2024, presented to the university. Guides prospective students, sends real-time updates and automates document processing and verification.",
    technologies: ["Microsoft Azure", "Langchain", "Django", "OpenAI Function Calling", "Vector Database", "RAG"],
    images: [
      { src: "/ESLSCA Chatbot/intro-majors.png", alt: "ESLSCA Chatbot Majors Provided Question/Answer" },
      { src: "/ESLSCA Chatbot/courses provided.png", alt: "ESLSCA Chatbot Courses Provided Question/Answer" },
      { src: "/ESLSCA Chatbot/newsletter-thanks.png", alt: "ESLSCA Chatbot Newsletter Subscription / Thanks message" },
    ],
    github: "#",
    // The hosted demo currently fails its TLS handshake (HTTP 525); flip back when it recovers.
    demo: "https://chatbot.eslsca.edu.eg/",
    demo_available: false,
    code_available: false,
  },
  {
    title: "Real-Time Facial Emotion Classification",
    slug: "facial-emotion-classification",
    description:
    "Developed a real-time facial emotion classification system using transfer learning (MobileNetV2, VGG) and a custom CNN, achieving 83% accuracy on FER-2013 dataset using fine-tuned MobileNetV2 model.",
    technologies: ["OpenCV", "CNN", "MobileNetV2", "VGG", "Flask"],
    images: [
      { src: "/RealTime Facial Emotion Classification Results Slideshow/neutral.png", alt: "Neutral Expression" },
      { src: "/RealTime Facial Emotion Classification Results Slideshow/happy.png", alt: "Happy Expression" },
      { src: "/RealTime Facial Emotion Classification Results Slideshow/fearful.png", alt: "Fearful Expression" },
      { src: "/RealTime Facial Emotion Classification Results Slideshow/sad.png", alt: "Sad Expression" },
      { src: "/RealTime Facial Emotion Classification Results Slideshow/surprised.png", alt: "Surprised Expression" },
    ],
    github: "https://github.com/Gallillio/RealTime_Facial_Emotion_Classification",
    demo: "You think I'm going to host a demo for this one? Hahaha",
    demo_available: false,
    code_available: true,
  },
  {
    title: "IIG-HEC Company Profile Website",
    slug: "iig-hec-website",
    period: "Jun. 2023 - Dec. 2023",
    description:
    "Company website for IIG-HEC, built during a software development internship: services, projects and a real-time blog. Live at iig.land.",
    technologies: ["JavaScript", "ReactJS", "NodeJS", "ExpressJS", "MongoDB", "TailwindCSS", "Firebase", "Vercel"],
    images: [
      { src: "/IIG-HEC Website/Projects.png", alt: "IIG-HEC Company Profile Website" },
      { src: "/IIG-HEC Website/Contact us.png", alt: "IIG-HEC Company Profile Website" },
      { src: "/IIG-HEC Website/Blog.png", alt: "IIG-HEC Company Profile Website" },
      { src: "/IIG-HEC Website/Main.png", alt: "IIG-HEC Company Profile Website" },
    ],
    github: "https://github.com/Gallillio/MERN-IIG_HEC_Company_Website",
    demo: "https://www.iig.land/",
    demo_available: true,
    code_available: true,
  },
  {
    title: "Data Visualizer and Analysis Tool",
    slug: "data-visualizer-tool",
    description:
    "Desktop tool for exploratory data analysis and preprocessing ahead of supervised machine learning: load a CSV, visualize distributions, handle missing values, encode columns and train models from a Tkinter interface.",
    technologies: ["Scikit-learn", "Numpy", "Pandas", "Matplotlib", "Seaborn", "Tkinter"],
    images: [
      { src: "/Data Visualizer Tool/Main.png", alt: "Main" },
      { src: "/Data Visualizer Tool/Histogram EDA.png", alt: "Histogram EDA" },
      { src: "/Data Visualizer Tool/Encode Column.png", alt: "Encode Column" },
      { src: "/Data Visualizer Tool/Detailed EDA.png", alt: "Detailed EDA" },
      { src: "/Data Visualizer Tool/Handle NA.png", alt: "Handle NA" },
    ],
    github: "https://github.com/Gallillio/Data_Science-Data_Visualizer_Tool?tab=readme-ov-file",
    demo: "#",
    demo_available: false,
    code_available: true,
  },
  {
    title: "My Portfolio Website",
    description:
    "The website you are currently on! My personal portfolio website showcasing projects, skills, and achievements. Designed as a unique terminal-style website that showcases my skills and projects.",
    technologies: ["Google Cloud", "TypeScript", "NextJS", "ReactJS", "TailwindCSS", "Vercel"],
    images: [
      { src: "https://i.pinimg.com/originals/12/f6/ac/12f6accc21f3cad0047fc68fc282569c.gif", alt: "Explore the website Right Here!", width: 498, height: 466 },
    ],
    github: "https://github.com/Gallillio/Portfolio_Website",
    demo: "https://portfolio.gallillio.com",
    demo_available: true,
    code_available: true,
  },
];

// The projects that have their own page under /projects/<slug>.
export const projectPages = projects.filter(
  (project): project is Project & { slug: string } => Boolean(project.slug)
)
