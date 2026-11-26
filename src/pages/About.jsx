import { achievements, education, profile } from "../data/site";
import DecodeText from "../components/fx/DecodeText";

export default function About() {
  return (
    <main className="page-main">
      <header className="page-header">
        <h1 className="page-title">
          <DecodeText text="About" perChar={55} />
        </h1>
      </header>

      <article className="prose">
        <div className="prose-intro">
          <p>
            I'm an {profile.role} at {profile.company}, building production
            Generative AI applications — LLM pipelines, RAG systems and AI
            agents. I graduated in Computer Science and Engineering from{" "}
            {education.school} in 2026.
          </p>
        </div>

        <section className="prose-section">
          <h2>Some history</h2>
          <p>
            I started on the MERN side of things — a full-stack internship at
            C-DAC Patna building a real-time multiplayer app, which is why the AI
            work I do now tends to arrive with a usable interface attached.
          </p>
          <p>
            I came back to C-DAC a year later on the AI team. That stretch was
            the one that pointed me at LLMs: a question generation platform
            running a fully local <code>llama.cpp</code> pipeline, so no data
            left the server. I also built an end-to-end diagnostic application
            and a classification model trained on 28,000+ medical images across
            24 classes to 94% validation accuracy.
          </p>
          <p>
            Now I'm at {profile.company}, designing, building and deploying
            Generative AI applications — LLM features with production
            guardrails, a multi-model layer across OpenAI, Claude and Gemini, and
            an LLM-as-a-judge grading engine with prompt injection protection.
          </p>
        </section>

        <section className="prose-section">
          <h2>What I care about</h2>
          <p>
            The unglamorous half of AI work. The ingestion pipeline that handles
            a scanned PDF without choking. The embedding model that actually fits
            the domain. The endpoint that returns in time. A demo is easy; a
            system someone depends on is not.
          </p>
          <ul>
            <li>
              <strong>Generative AI</strong> — RAG pipelines, AI agents, local
              inference with llama.cpp, multi-model support with fallbacks.
            </li>
            <li>
              <strong>LLM reliability</strong> — structured outputs, guardrails,
              confidence scoring and evaluation.
            </li>
            <li>
              <strong>Full-stack delivery</strong> — FastAPI and Node services
              behind React interfaces, so the model reaches the person who needs
              it.
            </li>
          </ul>
        </section>

        <section className="prose-section">
          <h2>Beyond the day job</h2>
          <ul>
            {achievements.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong> — {item.detail}
              </li>
            ))}
          </ul>
        </section>

        <section className="prose-section">
          <h2>Elsewhere</h2>
          <p>
            You can find my code on{" "}
            <a className="prose-link" href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            , my history on{" "}
            <a className="prose-link" href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            , or just{" "}
            <a className="prose-link" href={`mailto:${profile.email}`}>
              email me
            </a>
            .
          </p>
        </section>
      </article>
    </main>
  );
}
