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
            I'm an {profile.role} at {profile.company} and a final-year Computer
            Science student at {education.school}. I spend most of the week
            shipping AI systems — currently prompt-to-website generation, and
            before that medical imaging and local LLM inference at C-DAC Patna.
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
            the one that mattered: five medical image classification models, a
            ResNet50 trained across 28,000+ images and 24 disease classes to 94%
            validation accuracy, and an end-to-end diagnostic system with patient
            intake, secure image validation, and real-time prediction. I also
            wired a local <code>llama.cpp</code> pipeline into a question
            generation platform.
          </p>
          <p>
            Now I'm at {profile.company}, building a platform that turns a prompt
            into a complete, deployable website — multi-model inference through
            OpenRouter underneath, a GitHub push on the way out.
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
              <strong>Generative AI</strong> — RAG pipelines, local inference
              with llama.cpp, multi-model routing through OpenRouter.
            </li>
            <li>
              <strong>Applied ML</strong> — medical imaging at scale, evaluated
              honestly and wired into a real workflow.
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
