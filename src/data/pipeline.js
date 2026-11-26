// The site is built as an inference pipeline you scroll through. Every stage
// below maps to real work in `site.js` — the copy here is the narration, the
// numbers are pulled from shipped projects.

export const pipeline = [
  {
    id: "ingest",
    index: "01",
    name: "Ingest",
    verb: "Raw input, made usable",
    body: "PDFs, scanned documents, photographs, web pages. I build the ingestion layer that takes messy real-world input and doesn't choke on it — PyMuPDF and BeautifulSoup for extraction, Gemini 2.5 Flash-Lite for OCR, secure validation before anything hits a model.",
    tags: ["PyMuPDF", "BeautifulSoup", "OCR", "Validation"],
  },
  {
    id: "embed",
    index: "02",
    name: "Embed",
    verb: "Text becomes geometry",
    body: "Every chunk gets mapped into a vector space where distance means meaning. I pick the embedding model that actually fits the domain — intfloat/e5-large-v2 for documents — instead of reaching for whatever is default.",
    tags: ["e5-large-v2", "Chunking", "Vector space"],
  },
  {
    id: "retrieve",
    index: "03",
    name: "Retrieve",
    verb: "Find what matters",
    body: "Pinecone vector search wired through LangChain, returning the handful of passages that answer the question and nothing else. Retrieval quality is where a RAG system lives or dies.",
    tags: ["Pinecone", "LangChain", "Top-k"],
  },
  {
    id: "generate",
    index: "04",
    name: "Generate",
    verb: "Answer in context",
    body: "gpt-oss-120b via Groq for grounded answers, a fully local llama.cpp pipeline when data can't leave the server, and a multi-model layer across OpenAI, Claude and Gemini that falls back when a provider fails. The model is a component, not the whole product.",
    tags: ["gpt-oss-120b", "llama.cpp", "Multi-provider"],
  },
  {
    id: "ship",
    index: "05",
    name: "Ship",
    verb: "Into a real workflow",
    body: "FastAPI services behind React interfaces. JWT auth, Docker and Nginx, schema-validated outputs, confidence scoring and human review where the model isn't sure. A demo is easy; a system someone depends on is not.",
    tags: ["FastAPI", "React", "Docker", "Nginx"],
  },
];

// Real numbers from shipped work — animated as count-ups when scrolled into view.
export const metrics = [
  { value: 4, label: "LLM providers integrated", sub: "OpenAI · Claude · Gemini · Groq" },
  { value: 94, suffix: "%", label: "ResNet50 validation accuracy", sub: "28K images · 24 disease classes" },
  { value: 0.88, decimals: 2, label: "RMSE, movie recommender", sub: "MAE 0.677 · held-out test set" },
  { value: 66.4, decimals: 1, suffix: "%", label: "Precision@5", sub: "Hybrid recommender · relevant = rating ≥ 4" },
];
