// Pre-written answers for the Claude-style chat app. No model is called —
// a typed question is matched to the closest entry by keywords.
export const suggestions = [
  "why should you hire him?",
  "what's his best project?",
  "what does he do at Technosys?",
  "how does he make LLMs reliable?",
];

export const answers = [
  {
    q: "why should you hire him?",
    keys: ["hire", "why", "should", "fit", "good"],
    a: "Short version: he has shipped real Generative AI to production, not just notebooks. At Technosys he designed, built and deployed 7+ AI-powered applications, with guardrails like confidence scoring, rule-based fallbacks and human review. He builds the whole thing himself, from the LLM pipeline to the FastAPI backend and the React UI, and he cares about the boring parts that make AI dependable.",
  },
  {
    q: "what's his best project?",
    keys: ["best", "project", "built", "filesgpt", "rag"],
    a: "FilesGPT. It's a full-stack RAG app: upload a PDF, a scanned image or a web page and chat with it. Ingestion handles OCR with Gemini, chunks are embedded with e5-large-v2, stored in Pinecone with a separate namespace per user, and answers come from gpt-oss-120b, grounded strictly in the document. It's all on GitHub with a detailed README.",
  },
  {
    q: "what does he do at Technosys?",
    keys: ["technosys", "job", "work", "role", "company", "current"],
    a: "He's an AI/ML Engineer there. He has built LLM-driven sales outreach that generates customer profiles and personalised emails, LLM text classification with confidence scoring and fallbacks, a multi-model layer across OpenAI, Claude and Gemini, an LLM-as-a-judge grading engine with prompt injection protection, and an AI code generator with real-time streaming.",
  },
  {
    q: "how does he make LLMs reliable?",
    keys: ["reliable", "guardrail", "hallucinat", "production", "structured", "evaluation", "fallback"],
    a: "He treats the model as one component. Outputs are structured and validated against a schema, low-confidence results fall back to rules or go to a human reviewer, providers fail over to each other, and vision-model outputs are validated before they're used. Next on his list: proper evals and tracing.",
  },
  {
    q: "what's his tech stack?",
    keys: ["stack", "tech", "tools", "language", "skills", "python"],
    a: "Python, FastAPI and Pydantic on the backend; LangChain, Pinecone and the OpenAI, Claude and Gemini APIs for the AI layer; React and Tailwind on the frontend; PostgreSQL and MongoDB for data; Docker and Nginx on Linux to ship it.",
  },
  {
    q: "is he open to roles?",
    keys: ["open", "available", "contact", "reach", "email", "relocat"],
    a: "Yes, he's open to AI engineering roles and interesting collaborations, based in India and open to relocation. The fastest way to reach him is email: itsabhyudai@gmail.com. His LinkedIn and GitHub are in the dock too.",
  },
];

export const fallback =
  "I only know about Abhyudai's work, so I can't help with that one. Try asking about his projects, his role at Technosys, his stack, or whether he's open to roles.";

export function answerFor(question) {
  const q = question.toLowerCase();
  let best = null;
  let bestScore = 0;
  for (const entry of answers) {
    const score = entry.keys.filter((k) => q.includes(k)).length;
    if (score > bestScore) {
      best = entry;
      bestScore = score;
    }
  }
  return best ? best.a : fallback;
}
