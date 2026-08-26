export const profile = {
  name: "Abhyudai Shrivastava",
  firstName: "Abhyudai",
  role: "AI/ML Engineer",
  company: "Technosys",
  location: "Patna, India",
  availability: "Open to relocation",
  email: "itsabhyudai@gmail.com",
  phone: "+91 74848 44847",
  phoneHref: "+917484844847",
  linkedin: "https://www.linkedin.com/in/itsabhyudai",
  github: "https://github.com/itsabhyudai",
  avatar: "https://avatars.githubusercontent.com/u/118673359?v=4",
  // BASE_URL carries the /portfolio/ GitHub Pages prefix — a root-absolute
  // path here would 404 once the app is built and deployed.
  resume: `${import.meta.env.BASE_URL}abhyudai-shrivastava-resume.pdf`,
  tagline: "I build LLM systems that ship.",
  bio: "AI/ML Engineer at Technosys. I work across the whole stack of an AI product — RAG pipelines and local LLM inference on one end, FastAPI services and React interfaces on the other.",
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
  gpa: "7.28 / 10",
};

export const experience = [
  {
    id: "technosys",
    title: "AI/ML Engineer",
    company: "Technosys",
    duration: "Aug 2026 — Present",
    current: true,
    summary:
      "Building an AI platform that generates complete websites from natural-language prompts.",
    highlights: [
      "Building an AI-powered platform that generates complete websites from user prompts, integrating OpenRouter for multi-model LLM inference.",
      "Shipped GitHub integration that pushes generated projects straight into a user's own repositories.",
    ],
    stack: ["OpenRouter", "LLMs", "TypeScript", "React"],
  },
  {
    id: "cdac-ai",
    title: "AI & ML Intern",
    company: "C-DAC Patna",
    duration: "Mar 2026 — July 2026",
    summary:
      "Local LLM inference and medical imaging — from data pipeline to deployed diagnostic system.",
    highlights: [
      "Built an AI question-generation platform that creates contextual questions from user topics, integrating a local llama.cpp inference pipeline into the generation workflow.",
      "Developed 5+ medical image classification models and an end-to-end AI diagnostic system covering real-time prediction, secure image validation, patient intake, and result visualization.",
      "Designed a ResNet50-based classification model over 28K+ medical images across 24 disease classes, reaching 94% validation accuracy.",
    ],
    stack: ["llama.cpp", "PyTorch", "ResNet50", "FastAPI"],
  },
  {
    id: "cdac-web",
    title: "Full Stack Web Developer Intern",
    company: "C-DAC Patna",
    duration: "Sep 2024 — Dec 2024",
    summary: "Real-time multiplayer web app on the MERN stack.",
    highlights: [
      "Developed a responsive multiplayer web application using React, Tailwind CSS, and Framer Motion.",
      "Implemented RESTful APIs with Node.js and Express.js for real-time gameplay features.",
      "Improved UI design and interaction, increasing engagement by 30%.",
    ],
    stack: ["React", "Node.js", "Express.js", "Tailwind CSS"],
  },
  {
    id: "codroidhub",
    title: "Summer Trainee — AI with IoT",
    company: "CodroidHub Pvt. Ltd.",
    duration: "Summer 2023",
    summary: "Industrial training on applied AI for connected devices.",
    highlights: [
      "Completed summer industrial training on AI with IoT, covering sensor data pipelines and embedded inference.",
    ],
    stack: ["Python", "IoT", "ML"],
  },
];

export const projects = [
  {
    slug: "filesgpt",
    title: "FilesGPT",
    subtitle: "Unified Document Intelligence Platform",
    href: "https://github.com/itsabhyudai/FilesGPT",
    year: "2026",
    featured: true,
    accent: "#34d399",
    description:
      "A full-stack AI document assistant — upload, manage, and chat with PDFs, scanned documents, images, and web URLs through one retrieval pipeline.",
    highlights: [
      "Architected a full-stack AI document assistant with Python, FastAPI, React, and MongoDB, with authenticated multi-format uploads.",
      "Built an ingestion pipeline using PyMuPDF, BeautifulSoup, and Gemini 2.5 Flash-Lite to extract and preprocess text from PDFs, scans, images, and web pages.",
      "Designed a RAG pipeline with LangChain, intfloat/e5-large-v2 embeddings, Pinecone vector search, and Llama 3.3 70B Versatile for context-aware answers.",
    ],
    techStack: ["FastAPI", "LangChain", "Pinecone", "React", "MongoDB"],
  },
  {
    slug: "kodemamba",
    title: "Code Mamba",
    subtitle: "Dual-mode AI development platform",
    href: "https://github.com/itsabhyudai/kodemamba",
    year: "2026",
    featured: true,
    accent: "#22d3ee",
    description:
      "An AI development platform and website builder running multi-provider inference, with auth and billing wired in for real usage.",
    highlights: [
      "Dual-mode AI development platform and website builder backed by Gemini, OpenAI, and Anthropic models.",
      "JWT authentication and Stripe billing for production-ready multi-tenant use.",
    ],
    techStack: ["TypeScript", "Gemini", "Docker", "Stripe"],
  },
  {
    slug: "movie-rec",
    title: "Movie Recommendation System",
    subtitle: "Hybrid collaborative + content recommender",
    href: "https://github.com/itsabhyudai/Movie-Recommendation-System",
    year: "2025",
    featured: true,
    accent: "#a78bfa",
    description:
      "A hybrid recommender combining SVD collaborative filtering with TF-IDF content similarity, evaluated properly and served end to end.",
    highlights: [
      "Built a hybrid recommender using SVD-based collaborative filtering and TF-IDF cosine similarity for content-based recommendations.",
      "Evaluated on MovieLens with RMSE, MAE, and Precision@5 — achieving RMSE 0.88 and 66.4% Precision@5.",
      "Served the trained model through a FastAPI backend and React frontend for per-user recommendations.",
    ],
    techStack: ["Python", "SVD", "FastAPI", "React"],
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
    { name: "LangChain", icon: "https://cdn.simpleicons.org/langchain/1C3C3C" },
    { name: "llama.cpp", icon: "https://cdn.simpleicons.org/meta/0668E1" },
    { name: "Pinecone", icon: "https://cdn.simpleicons.org/pinecone/ffffff" },
    { name: "Gemini", icon: "https://cdn.simpleicons.org/googlegemini/8E75B2" },
  ],
  "Machine Learning": [
    { name: "PyTorch", icon: "https://cdn.simpleicons.org/pytorch/EE4C2C" },
    { name: "TensorFlow", icon: "https://cdn.simpleicons.org/tensorflow/FF6F00" },
    { name: "Scikit-learn", icon: "https://cdn.simpleicons.org/scikitlearn/F7931E" },
    { name: "NumPy", icon: "https://cdn.simpleicons.org/numpy/4DABCF" },
    { name: "Pandas", icon: "https://cdn.simpleicons.org/pandas/ffffff" },
    { name: "CNNs", icon: "https://cdn.simpleicons.org/pytorch/EE4C2C" },
  ],
  Backend: [
    { name: "FastAPI", icon: "https://cdn.simpleicons.org/fastapi/009688" },
    { name: "Flask", icon: "https://cdn.simpleicons.org/flask/ffffff" },
    { name: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs/339933" },
    { name: "Express.js", icon: "https://cdn.simpleicons.org/express/ffffff" },
  ],
  Frontend: [
    { name: "React.js", icon: "https://cdn.simpleicons.org/react/61DAFB" },
    { name: "Tailwind CSS", icon: "https://cdn.simpleicons.org/tailwindcss/06B6D4" },
    { name: "Vite", icon: "https://cdn.simpleicons.org/vite/646CFF" },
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
  Tools: [
    { name: "Git", icon: "https://cdn.simpleicons.org/git/F05032" },
    { name: "GitHub", icon: "https://cdn.simpleicons.org/github/ffffff" },
    { name: "Docker", icon: "https://cdn.simpleicons.org/docker/2496ED" },
    { name: "Linux", icon: "https://cdn.simpleicons.org/linux/FCC624" },
  ],
};

export const achievements = [
  {
    title: "Core Member, AIKYAM",
    org: "Official club of ASET, Amity University Patna",
    detail:
      "Organize technical events, foster industry collaborations, and drive AI learning initiatives on campus.",
  },
  {
    title: "HacktoberFest 2023 — Level 4",
    org: "Open source",
    detail:
      "Earned the Level-4 badge for consistent open-source contributions with published Python projects on GitHub.",
  },
  {
    title: "Full Stack Web Development (MERN)",
    org: "Certified by C-DAC Patna",
    detail: "Formal certification following the full-stack internship program.",
  },
  {
    title: "Summer Industrial Training — AI with IoT",
    org: "CodroidHub Pvt. Ltd.",
    detail: "Applied AI for connected devices and sensor-driven systems.",
  },
];

export const marqueeItems = [
  "RAG Pipelines",
  "Local LLM Inference",
  "Medical Imaging",
  "Vector Search",
  "FastAPI",
  "PyTorch",
  "React",
  "Full-Stack AI",
];
