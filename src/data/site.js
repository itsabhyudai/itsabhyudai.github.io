export const profile = {
  name: "Abhyudai Shrivastava",
  firstName: "Abhyudai",
  role: "AI Engineer",
  company: "Technosys",
  location: "India",
  availability: "Open to relocation",
  email: "itsabhyudai@gmail.com",
  linkedin: "https://www.linkedin.com/in/itsabhyudai",
  github: "https://github.com/itsabhyudai",
  avatar: "https://avatars.githubusercontent.com/u/118673359?v=4",
  // BASE_URL follows the base path set in vite.config.js — a hard-coded
  // path here would break if the site ever moved to a sub-path.
  resume: `${import.meta.env.BASE_URL}abhyudai-shrivastava-resume.pdf`,
  tagline: "I build LLM systems that ship.",
  bio: "AI Engineer at Technosys building production Generative AI applications — LLM pipelines, RAG systems and AI agents, with FastAPI services on one end and React interfaces on the other.",
};

export const socialLinks = [
  { name: "GitHub", url: profile.github, handle: "@itsabhyudai" },
  { name: "LinkedIn", url: profile.linkedin, handle: "in/itsabhyudai" },
  { name: "Email", url: `mailto:${profile.email}`, handle: profile.email },
  { name: "Résumé", url: profile.resume, handle: "PDF" },
];

// Primary site navigation — one route per page.
export const navLinks = [
  { name: "About", to: "/about" },
  { name: "Resume", to: "/resume" },
  { name: "Work", to: "/work" },
  { name: "Contact", to: "/contact" },
];

// Footer "Explore" list — same destinations plus Home.
export const footerLinks = [
  { name: "Home", to: "/" },
  { name: "About", to: "/about" },
  { name: "Resume", to: "/resume" },
  { name: "Work", to: "/work" },
  { name: "Contact", to: "/contact" },
];

export const education = {
  degree: "B.Tech, Computer Science Engineering",
  school: "Amity University Patna",
  dates: "Aug 2022 — July 2026",
};

export const experience = [
  {
    id: "technosys",
    title: "AI/ML Engineer",
    company: "Technosys",
    duration: "Aug 2026 — Present",
    current: true,
    summary:
      "Production Generative AI applications — LLM pipelines, guardrails and multi-model support.",
    highlights: [
      "Designed, built and deployed 7+ AI-powered applications as an AI Engineer including LLM-driven outreach that generates customer profiles and personalized emails.",
      "Shipped Generative AI features with production guardrails, including LLM text classification with confidence scoring and rule-based fallbacks, human-in-the-loop review, and validated vision model outputs.",
      "Built LLM platforms with multi-model support (OpenAI, Claude, Gemini), including an LLM-as-a-judge grading engine with prompt injection protection and an AI code generator with real-time streaming.",
    ],
    stack: ["Python", "FastAPI", "React", "OpenAI", "Claude", "Gemini", "Docker"],
  },
  {
    id: "cdac-ai",
    title: "AI/ML Intern",
    company: "C-DAC Patna",
    duration: "Mar 2026 — July 2026",
    summary:
      "Local LLM inference and medical imaging — from data pipeline to a working diagnostic application.",
    highlights: [
      "Developed an end-to-end AI diagnostic application with real-time inference, secure image validation, patient intake and result visualization, served through a Flask backend.",
      "Built an AI-powered question generation platform that creates contextual questions from user-provided topics, running a fully local LLM inference pipeline with llama.cpp, so no data leaves the server.",
      "Designed a deep learning classification model on 28K+ medical images across 24 disease classes, achieving 94% validation accuracy.",
    ],
    stack: ["Flask", "llama.cpp", "PyTorch", "ResNet50"],
  },
  {
    id: "cdac-web",
    title: "Web Development Intern",
    company: "C-DAC Patna",
    duration: "Sep 2024 — Dec 2024",
    summary: "Real-time multiplayer web app on the MERN stack.",
    highlights: [
      "Developed a responsive multiplayer web application using React, Tailwind CSS, and Framer Motion.",
      "Implemented RESTful APIs using Node.js and Express.js for real-time gameplay features.",
      "Enhanced user experience by improving UI design and interaction.",
    ],
    stack: ["React", "Node.js", "Express.js", "Tailwind CSS"],
  },
  {
    id: "codroidhub",
    title: "Summer Trainee — AI with IoT",
    company: "CodroidHub Pvt. Ltd.",
    duration: "Summer 2023",
    summary: "Summer industrial training on AI with IoT.",
    highlights: [
      "Completed summer industrial training on Artificial Intelligence with Internet of Things.",
    ],
    stack: ["Python", "IoT"],
  },
];

export const projects = [
  {
    slug: "filesgpt",
    title: "FilesGPT",
    subtitle: "Document intelligence platform (RAG)",
    href: "https://github.com/itsabhyudai/FilesGPT",
    year: "2026",
    featured: true,
    accent: "#34d399",
    description:
      "A full-stack AI document assistant — upload, manage, and chat with PDFs, scanned documents, images, and web URLs through one retrieval pipeline, with answers grounded strictly in the source.",
    highlights: [
      "Architected a full-stack AI document assistant with Python, FastAPI, React, and MongoDB, with authenticated multi-format uploads.",
      "Built an ingestion pipeline using PyMuPDF, BeautifulSoup, and Gemini 2.5 Flash-Lite to extract and preprocess text from PDFs, scans, images, and web pages.",
      "Designed a RAG pipeline with LangChain, intfloat/e5-large-v2 embeddings, Pinecone vector search with per-user namespaces, and gpt-oss-120b via Groq for context-aware answers.",
    ],
    techStack: ["FastAPI", "LangChain", "Pinecone", "React", "MongoDB", "Docker"],
  },
  {
    slug: "pip",
    title: "Pip",
    subtitle: "Voice-based vocabulary coach",
    href: "https://github.com/itsabhyudai/vocabcoach",
    year: "2026",
    featured: true,
    accent: "#22d3ee",
    description:
      "Say or type a word and Pip explains it, corrects the spelling, and quizzes you on the words you've learned — hands-free, in the browser.",
    highlights: [
      "Voice input and spoken replies through the browser's Web Speech API, with typed input as a fallback.",
      "FastAPI backend with conversational session state: the current word, learned words, quiz and score.",
    ],
    techStack: ["React", "FastAPI", "Web Speech API", "Docker"],
  },
  {
    slug: "movie-rec",
    title: "Movie Recommendation System",
    subtitle: "Hybrid collaborative + content recommender",
    href: "https://github.com/itsabhyudai/Movie-Recommendation-System",
    year: "2026",
    featured: true,
    accent: "#a78bfa",
    description:
      "A hybrid recommender combining SVD collaborative filtering with TF-IDF content similarity, evaluated on a held-out test set.",
    highlights: [
      "Built a hybrid recommender using SVD-based collaborative filtering and TF-IDF cosine similarity for content-based recommendations.",
      "Evaluated the SVD model with RMSE, MAE, and Precision@5 — RMSE 0.880, MAE 0.677, and 66.4% Precision@5.",
    ],
    techStack: ["Python", "Surprise (SVD)", "scikit-learn", "Pandas"],
  },
  {
    slug: "langchain-playground",
    title: "LangChain Playground",
    subtitle: "Hands-on LLM building blocks",
    href: "https://github.com/itsabhyudai/LangChain-playground",
    year: "2026",
    accent: "#f97316",
    description:
      "Focused LangChain demos — chat models, embeddings, prompt templates, output parsers and structured output across OpenAI, Anthropic, Gemini, Hugging Face and Ollama.",
    highlights: [
      "Typed structured output with Pydantic, TypedDict and JSON schema across multiple LLM providers.",
    ],
    techStack: ["LangChain", "Python", "Pydantic", "Ollama"],
  },
  {
    slug: "skill-gap",
    title: "Skill Gap Analyzer",
    subtitle: "Resume parsing and gap detection",
    href: "https://github.com/itsabhyudai/skill-gap-analyzer",
    year: "2025",
    accent: "#f5c542",
    description:
      "Upload a resume PDF, detect the skills it lists, and surface the gaps against a target stack.",
    highlights: [
      "Parses resume PDFs server-side and matches extracted skills against a configurable target stack.",
    ],
    techStack: ["Express.js", "pdf-parse", "React"],
  },
  {
    slug: "sorting-visualizer",
    title: "Sorting Visualizer",
    subtitle: "Algorithms, animated",
    href: "https://itsabhyudai.github.io/sorting_visualizer/",
    year: "2024",
    accent: "#fb7185",
    description:
      "Interactive sorting algorithms with live controls for array size and animation delay.",
    highlights: [
      "Live, controllable visualizations of classic sorting algorithms with adjustable size and speed.",
    ],
    techStack: ["React", "Tailwind CSS", "Framer Motion"],
  },
  {
    slug: "snl-quiz",
    title: "SNL Quiz",
    subtitle: "Quiz engine inside a board game",
    href: "https://github.com/itsabhyudai/snl-quiz",
    year: "2024",
    accent: "#60a5fa",
    description:
      "A quiz UI wrapped in a Snakes and Ladders game, built during full-stack work at C-DAC.",
    highlights: [
      "Turn-based quiz game blending board-game mechanics with a timed question engine.",
    ],
    techStack: ["React", "Framer Motion", "Vite"],
  },
];

export const skillGroups = {
  "Generative AI": [
    { name: "LLMs", icon: "https://cdn.simpleicons.org/openai/ffffff" },
    { name: "RAG", icon: "https://cdn.simpleicons.org/langchain/1C3C3C" },
    { name: "AI Agents", icon: "https://cdn.simpleicons.org/langchain/1C3C3C" },
    { name: "LangChain", icon: "https://cdn.simpleicons.org/langchain/1C3C3C" },
    { name: "OpenAI API", icon: "https://cdn.simpleicons.org/openai/ffffff" },
    { name: "Claude", icon: "https://cdn.simpleicons.org/claude/D97757" },
    { name: "Gemini", icon: "https://cdn.simpleicons.org/googlegemini/8E75B2" },
    { name: "Vector Databases", icon: "https://cdn.simpleicons.org/pinecone/ffffff" },
    { name: "Pinecone", icon: "https://cdn.simpleicons.org/pinecone/ffffff" },
    { name: "llama.cpp", icon: "https://cdn.simpleicons.org/meta/0668E1" },
  ],
  Backend: [
    { name: "FastAPI", icon: "https://cdn.simpleicons.org/fastapi/009688" },
    { name: "Pydantic", icon: "https://cdn.simpleicons.org/pydantic/E92063" },
    { name: "Flask", icon: "https://cdn.simpleicons.org/flask/ffffff" },
    { name: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs/339933" },
    { name: "Express.js", icon: "https://cdn.simpleicons.org/express/ffffff" },
  ],
  Languages: [
    { name: "Python", icon: "https://cdn.simpleicons.org/python/3776AB" },
    { name: "JavaScript", icon: "https://cdn.simpleicons.org/javascript/F7DF1E" },
    { name: "TypeScript", icon: "https://cdn.simpleicons.org/typescript/3178C6" },
  ],
  Databases: [
    { name: "PostgreSQL", icon: "https://cdn.simpleicons.org/postgresql/4169E1" },
    { name: "MySQL", icon: "https://cdn.simpleicons.org/mysql/4479A1" },
    { name: "MongoDB", icon: "https://cdn.simpleicons.org/mongodb/47A248" },
  ],
  Frontend: [
    { name: "React.js", icon: "https://cdn.simpleicons.org/react/61DAFB" },
    { name: "Tailwind CSS", icon: "https://cdn.simpleicons.org/tailwindcss/06B6D4" },
    { name: "Vite", icon: "https://cdn.simpleicons.org/vite/646CFF" },
  ],
  "Machine Learning": [
    { name: "PyTorch", icon: "https://cdn.simpleicons.org/pytorch/EE4C2C" },
    { name: "TensorFlow", icon: "https://cdn.simpleicons.org/tensorflow/FF6F00" },
    { name: "Scikit-learn", icon: "https://cdn.simpleicons.org/scikitlearn/F7931E" },
    { name: "NumPy", icon: "https://cdn.simpleicons.org/numpy/4DABCF" },
    { name: "Pandas", icon: "https://cdn.simpleicons.org/pandas/ffffff" },
  ],
  Tools: [
    { name: "Docker", icon: "https://cdn.simpleicons.org/docker/2496ED" },
    { name: "Nginx", icon: "https://cdn.simpleicons.org/nginx/009639" },
    { name: "Linux", icon: "https://cdn.simpleicons.org/linux/FCC624" },
    { name: "Git", icon: "https://cdn.simpleicons.org/git/F05032" },
    { name: "GitHub", icon: "https://cdn.simpleicons.org/github/ffffff" },
  ],
};

export const certifications = [
  { title: "SAP Certified — Back-End Developer — ABAP Cloud", issuer: "SAP", date: "Mar 2026" },
  { title: "GitHub Foundations", issuer: "GitHub", date: "Apr 2025" },
  { title: "Full Stack Web Development using MERN Stack", issuer: "C-DAC Patna", date: "Aug 2024" },
  { title: "The Joy of Computing using Python", issuer: "NPTEL · IIT Madras", date: "Nov 2023" },
  { title: "Hacktoberfest 2023 Contributor", issuer: "Hacktoberfest", date: "Oct 2023" },
];

export const achievements = [
  {
    title: "Core Member, AIKYAM",
    org: "Official club of ASET, Amity University Patna",
    detail:
      "Organized technical events, managed collaborations, and helped drive AI learning initiatives on campus.",
  },
  {
    title: "HacktoberFest 2023 — Level 4",
    org: "Open source",
    detail:
      "Reached all four levels by contributing merged pull requests to open-source repositories on GitHub.",
  },
  {
    title: "Full Stack Web Development (MERN)",
    org: "Certified by C-DAC Patna",
    detail: "Formal certification following the full-stack internship program.",
  },
  {
    title: "Summer Industrial Training — AI with IoT",
    org: "CodroidHub Pvt. Ltd.",
    detail: "Summer industrial training on Artificial Intelligence with Internet of Things.",
  },
];

export const marqueeItems = [
  "RAG Pipelines",
  "LLM Apps",
  "AI Agents",
  "Vector Search",
  "FastAPI",
  "LangChain",
  "React",
  "Full-Stack AI",
];
