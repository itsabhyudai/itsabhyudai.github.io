// Mirror of the real LinkedIn profile (linkedin.com/in/itsabhyudai),
// copied section by section. Update this file when the profile changes.
//
// Profile photo / banner: drop `photo.jpg` and/or `banner.jpg` (or .png/.webp)
// into the /linkedin folder at the project root and they are used
// automatically. Otherwise the GitHub avatar and a plain banner are shown.

const media = import.meta.glob("/linkedin/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}", {
  eager: true,
  query: "?url",
  import: "default",
});
const pick = (name) => Object.entries(media).find(([p]) => p.split("/").pop().toLowerCase().startsWith(name))?.[1] || null;

export const li = {
  url: "https://www.linkedin.com/in/itsabhyudai",
  photo: pick("photo"),
  banner: pick("banner"),
  name: "Abhyudai Shrivastava",
  pronouns: "He/Him",
  headline: "AI Engineer @ Technosys | Generative AI, LLM Apps, RAG & AI Agents | Backend Engineering",
  location: "India",
  currentCompany: "Technosys IT Management Private Limited",
  school: "Amity University Patna",
  connections: "500+ connections",
  followers: "932 followers",

  about: [
    "I'm an AI Engineer based in India, building production-ready Generative AI applications.",
    "I work across LLM engineering, RAG systems, AI agents and backend development, with one goal: AI that is reliable and useful in the real world, not just impressive in a demo.",
    "What interests me most is the engineering behind AI systems: retrieval quality, evaluation, structured outputs, error handling, and everything it takes to make an LLM dependable inside a real product.",
    "I like understanding how things work under the hood, and I share what I learn here as I go.",
    "Generative AI • LLMs • RAG • AI Agents • Python • FastAPI • LangChain",
  ],
  topSkills: [
    "Generative AI",
    "Large Language Models (LLM)",
    "Retrieval-Augmented Generation (RAG)",
    "AI Agents",
    "Python (Programming Language)",
  ],

  experience: [
    {
      title: "AI/ML Engineer",
      company: "Technosys IT Management Private Limited",
      type: "Full-time",
      start: "2026-08",
      end: null,
      location: null,
      mode: "On-site",
      bullets: [
        "Designed, built and deployed 7+ AI-powered applications as an AI Engineer including LLM-driven outreach that generates customer profiles and personalized emails.",
        "Shipped Generative AI features with production guardrails, including LLM text classification with confidence scoring and rule-based fallbacks, human-in-the-loop review, and validated vision model outputs.",
        "Built LLM platforms with multi-model support (OpenAI, Claude, Gemini), including an LLM-as-a-judge grading engine with prompt injection protection and an AI code generator with real-time streaming.",
      ],
      skills: "Generative AI, Google Gemini and +14 skills",
    },
    {
      title: "AI/ML Intern",
      company: "CDAC Patna",
      type: "Internship",
      start: "2026-03",
      end: "2026-07",
      location: "Patna, Bihar, India",
      mode: "On-site",
      bullets: [
        "Developed an end-to-end AI diagnostic application with real-time inference, secure image validation, patient intake and result visualization, served through a Flask backend.",
        "Built an AI-powered question generation platform that creates contextual questions from user-provided topics, running a fully local LLM inference pipeline with llama.cpp, so no data leaves the server.",
        "Designed a deep learning classification model on 28K+ medical images across 24 disease classes, achieving 94% validation accuracy.",
      ],
      skills: "Generative AI, Git and +9 skills",
    },
    {
      title: "Web Development Intern",
      company: "CDAC Patna",
      type: "Internship",
      start: "2024-09",
      end: "2024-12",
      location: "Patna, Bihar, India",
      mode: "On-site",
      bullets: [
        "Developed a responsive multiplayer web application using React, Tailwind CSS, and Framer Motion.",
        "Implemented RESTful APIs using Node.js and Express.js for real-time gameplay features.",
        "Enhanced user experience by improving UI design and interaction.",
      ],
      skills: "Git, Express.js and +4 skills",
    },
    {
      title: "Summer Trainee, AI with IoT",
      company: "CodroidHub Pvt. Ltd.",
      type: null,
      start: "2023-06",
      end: "2023-07",
      location: "Patna, Bihar, India",
      mode: "On-site",
      text: "Successfully completed my Summer Industrial Training on Artificial Intelligence with Internet of Things offered by CodroidHub Pvt. Ltd.",
      skills: "Internet of Things (IoT), Artificial Intelligence (AI) and +1 skill",
    },
  ],

  education: [
    {
      school: "Amity University Patna",
      degree: "Bachelor of Technology, Computer Science and Engineering",
      dates: "Aug 2022 – Jul 2026",
    },
    {
      school: "DAV Schools Network",
      degree: "Intermediate , Science-PCM",
      dates: "Aug 2020 – Jul 2022",
      text: "Won the Master D.A.V. 2022 title",
    },
    {
      school: "St. Xavier's High School, Patna",
      degree: "Matriculation",
      dates: "Apr 2010 – Jul 2020",
      text: "Best Student Award — I received the Best Student Award for the academic year 2018-2019. INCA National Map Quiz — Participated in the National Map Quiz organized by Indian National Cartographic Association (INCA).",
    },
  ],

  certifications: [
    {
      name: "SAP Certified - Back-End Developer - ABAP Cloud",
      issuer: "SAP",
      issued: "Mar 2026",
      url: "https://www.credly.com/earner/earned/badge/299f41d7-4e7f-40a0-bf51-a41b11365986",
      skills: "Full-Stack Development, REST APIs, +1 skill",
    },
    {
      name: "GitHub Foundations",
      issuer: "GitHub",
      issued: "Apr 2025",
      url: "https://www.credly.com/earner/earned/badge/f668790b-e0f8-471c-9a7f-52f465586792",
      skills: "GitHub, Git",
    },
    {
      name: "Full Stack Web Development using MERN Stack",
      issuer: "CDAC Patna",
      issued: "Aug 2024",
      credentialId: "C-DAC/PAT/STT/2407/16009",
      skills: "JavaScript, React.js, +3 skills",
    },
    {
      name: "The Joy of Computing using Python",
      issuer: "Indian Institute of Technology, Madras",
      issued: "Nov 2023",
      credentialId: "NPTEL23CS108S644302136",
      skills: "Python (Programming Language)",
    },
    {
      name: "Hacktoberfest2023 Contributor Badge",
      issuer: "Hacktoberfest",
      issued: "Oct 2023",
      url: "https://www.holopin.io/@itsabhyudai",
      skills: "GitHub",
    },
  ],

  projects: [
    {
      name: "FilesGPT: Document Intelligence Platform (RAG)",
      text: "Full-stack RAG application for chatting with PDFs, scanned documents, images, and web pages, using OCR, embeddings, and vector search to retrieve relevant context and generate grounded answers.",
      url: "https://github.com/itsabhyudai/FilesGPT",
      skills: "Optical Character Recognition (OCR), Semantic Search and +10 skills",
    },
    {
      name: "Pip: Voice-Based Vocabulary Coach",
      text: "A voice-based vocabulary coach that helps users learn, spell and practise words through hands-free, interactive conversations. Features speech recognition, text-to-speech, conversational state management and fuzzy answer matching for a more engaging learning experience.",
      url: "https://github.com/itsabhyudai/vocabcoach",
      skills: "Speech Recognition, React.js and +3 skills",
    },
  ],

  volunteering: [
    {
      role: "Core Member",
      org: "AIKYAM - ASET",
      dates: "Jan 2025 - Jul 2026 · 1 yr 7 mos",
      cause: "Science and Technology",
      text: "Contributed as a core member of AIKYAM - Official Club of ASET, Amity University Patna. Responsible for organizing events, managing collaborations, and engaging in meaningful activities to foster learning and growth.",
    },
    {
      role: "Volunteer",
      org: "HackIt 25 Hackathon",
      text: "Assisted in organizing HackIt 25, a two-days hackathon bringing together developers and innovators. Managed registrations, logistics, mentoring participants, coordinating with judges. Ensured smooth event execution by collaborating with team members and handling real-time challenges. Contributed to fostering an engaging and competitive environment for participants.",
    },
  ],

  skills: [
    "Generative AI", "Large Language Models (LLM)", "Retrieval-Augmented Generation (RAG)", "Python (Programming Language)",
    "AI Agents", "LangChain", "OpenAI API", "Google Gemini", "Vector Databases", "Semantic Search", "Pinecone.io",
    "Optical Character Recognition (OCR)", "Speech Recognition", "FastAPI", "REST APIs", "Flask", "Docker",
    "Software Deployment", "Nginx", "Linux", "PostgreSQL", "MongoDB", "MySQL", "SQL", "Claude Code", "Git", "GitHub",
    "React.js", "JavaScript", "Node.js", "Express.js", "Full-Stack Development", "Tailwind CSS",
    "Artificial Intelligence (AI)", "PyTorch", "TensorFlow", "Convolutional Neural Networks (CNN)", "Cybersecurity",
    "Internet of Things (IoT)",
  ],

  languages: [
    { name: "English", level: "Full professional proficiency" },
    { name: "Hindi", level: "Native or bilingual proficiency" },
  ],

  interests: ["Hugging Face", "LangChain", "Google DeepMind", "Anthropic", "Claude", "NVIDIA", "Databricks", "Meta"],
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "Aug 2026 - Present · 4 mos", computed the same way LinkedIn does
// (inclusive months), so "Present" roles stay correct over time.
export function dateRange(start, end) {
  const [sy, sm] = start.split("-").map(Number);
  const now = new Date();
  const [ey, em] = end ? end.split("-").map(Number) : [now.getFullYear(), now.getMonth() + 1];
  const months = (ey - sy) * 12 + (em - sm) + 1;
  const y = Math.floor(months / 12);
  const m = months % 12;
  const dur = [y ? `${y} yr${y > 1 ? "s" : ""}` : "", m ? `${m} mo${m > 1 ? "s" : ""}` : ""].filter(Boolean).join(" ");
  const fmt = (yy, mm) => `${MONTHS[mm - 1]} ${yy}`;
  return `${fmt(sy, sm)} - ${end ? fmt(ey, em) : "Present"} · ${dur}`;
}
