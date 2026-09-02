// The site is built as an inference pipeline you scroll through. Every stage
// below maps to real work in `site.js` — the copy here is the narration, the
// numbers are pulled from shipped projects.

export const pipeline = [
  {
    id: "ingest",
    index: "01",
    name: "Ingest",
    verb: "Raw input, made usable",
    body: "PDFs, scanned documents, photographs, web pages, 28K medical images. I build the ingestion layer that takes messy real-world input and doesn't choke on it — PyMuPDF and BeautifulSoup for extraction, Gemini 2.5 Flash-Lite for OCR, secure validation before anything hits a model.",
    tags: ["PyMuPDF", "BeautifulSoup", "OCR", "Image validation"],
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
    body: "Llama 3.3 70B in production, a local llama.cpp pipeline for on-prem inference, multi-model routing through OpenRouter across Gemini, OpenAI and Anthropic. The model is a component, not the whole product.",
    tags: ["Llama 3.3 70B", "llama.cpp", "OpenRouter"],
  },
  {
    id: "ship",
    index: "05",
    name: "Ship",
    verb: "Into a real workflow",
    body: "FastAPI and Node services behind React interfaces. JWT auth, Stripe billing, Docker, a GitHub push on the way out, real-time prediction and result visualization. A demo is easy; a system someone depends on is not.",
    tags: ["FastAPI", "React", "Docker", "Stripe"],
  },
];

// Real numbers from shipped work — animated as count-ups when scrolled into view.
export const metrics = [
  { value: 94, suffix: "%", label: "ResNet50 validation accuracy", sub: "28K images · 24 disease classes" },
  { value: 28000, format: "compact", prefix: "+", label: "Medical images trained across", sub: "End-to-end diagnostic system" },
  { value: 70, suffix: "B", label: "Parameter model in production", sub: "Llama 3.3 70B Versatile" },
  { value: 0.88, decimals: 2, label: "RMSE on MovieLens", sub: "66.4% Precision@5, hybrid recommender" },
];
