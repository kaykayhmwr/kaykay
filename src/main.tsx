import { useEffect, useRef, useState, useCallback } from "react";
import { createRoot } from "react-dom/client";
import { content, contact, credential, type Language } from "./content";
import "./style.css";

const asset = (name: string) =>
  `${import.meta.env.BASE_URL}images/${name}`;

function initialLanguage(): Language {
  try {
    return localStorage.getItem("portfolio-language") === "vi"
      ? "vi"
      : "en";
  } catch {
    return "en";
  }
}

function App() {
  const [lang, setLang] = useState<Language>(initialLanguage);
  const [page, setPage] = useState(0);

  const move = useCallback(
    (delta: number) =>
      setPage((p) => Math.max(0, Math.min(1, p + delta))),
    [],
  );

  const start = useRef<{ x: number; y: number } | null>(null);
  const t = content[lang];

  // Language
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.name + " — Portfolio";

    try {
      localStorage.setItem("portfolio-language", lang);
    } catch {}
  }, [lang, t.name]);

  // Preload portrait
  useEffect(() => {
    const img = new Image();
    img.src = asset("portrait.jpg");
  }, []);

  // Scroll to top when changing stories
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [page]);

  // Keyboard navigation
  useEffect(() => {
    const listener = (e: KeyboardEvent) => {
      if (
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      )
        return;

      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        move(e.key === "ArrowLeft" ? -1 : 1);
      }
    };

    window.addEventListener("keydown", listener);

    return () => window.removeEventListener("keydown", listener);
  }, [move]);

  return (
    <div
      className="portfolio"
      onTouchStart={(e) => {
        start.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
        };
      }}
      onTouchCancel={() => {
        start.current = null;
      }}
      onTouchEnd={(e) => {
        if (!start.current) return;

        const dx = e.changedTouches[0].clientX - start.current.x;
        const dy = e.changedTouches[0].clientY - start.current.y;

        start.current = null;

        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4)
          move(dx < 0 ? 1 : -1);
      }}
    >
      {/* HEADER */}
      <header>
        <nav className="story-bars" aria-label={t.story}>
          {[0, 1].map((i) => (
            <button
              key={i}
              className={page === i ? "active" : ""}
              aria-current={page === i ? "step" : undefined}
              aria-label={`${t.story} ${i + 1}: ${
                i === 0 ? t.labels.objective : t.labels.projects
              }`}
              onClick={() => setPage(i)}
            >
              <span />
            </button>
          ))}
        </nav>

        <div className="languages" aria-label="Language">
          <button
            lang="en"
            aria-pressed={lang === "en"}
            onClick={() => setLang("en")}
          >
            ENG
          </button>

          <button
            lang="vi"
            aria-pressed={lang === "vi"}
            onClick={() => setLang("vi")}
          >
            VIE
          </button>
        </div>
      </header>

      {/* MAIN */}
      <main>
        <h1>
          <span className="name-line">
            {t.name.split(" ").slice(0, 2).join(" ")}
          </span>{" "}
          <span className="name-line">
            {t.name.split(" ").slice(2).join(" ")}
          </span>
        </h1>

        <div className="story-layout">
          <button
            className="side previous"
            aria-label={t.previous}
            disabled={page === 0}
            onClick={() => move(-1)}
          >
            <span>←</span>
          </button>

          <section className="story-content" key={page}>
            {page === 0 ? (
              <>
                {/* STORY 01 — PERSONAL PROFILE */}
                <img
                  className="portrait"
                  src={asset("portrait.jpg")}
                  alt={t.name}
                />

                <h2>{t.location}</h2>

                <div className="contact">
                  <a href="tel:+84337223013">{contact.phone}</a>
                  <span aria-hidden="true"> | </span>
                  <a href={`mailto:${contact.email}`}>
                    {contact.email}
                  </a>
                </div>

                {/* OBJECTIVE */}
                <section className="block">
                  <h3>{t.labels.objective}</h3>
                  <p className="h4">{t.objective}</p>
                </section>

                {/* EDUCATION */}
                <section className="block">
                  <h3>{t.labels.education}</h3>

                  {t.education.map((line, i) => (
                    <p className="h4" key={i}>
                      {line}
                    </p>
                  ))}
                </section>

                {/* EXPERIENCE */}
                <section className="block">
                  <h3>{t.labels.experience}</h3>

                  <p className="item-title">
                    {t.experience.title}
                  </p>

                  <p className="meta">
                    {t.experience.meta}
                  </p>

                  {t.experience.details.map((line, i) => (
                    <p className="h4" key={i}>
                      {line}
                    </p>
                  ))}
                </section>

                {/* SKILLS */}
                <section className="block">
                  <h3>{t.labels.skills}</h3>

                  {t.skills.map(([title, description]) => (
                    <p className="h4" key={title}>
                      <strong>{title}: </strong>
                      {description}
                    </p>
                  ))}
                </section>

                {/* CERTIFICATIONS */}
                <section className="block">
                  <h3>{t.labels.certificates}</h3>

                  <p className="h4">
                    {t.certificate} ·{" "}
                    <a
                      href={credential}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t.labels.credential}
                    </a>
                  </p>
                </section>
              </>
            ) : (
              /* STORY 02 — ACADEMIC PROJECTS */
              <section className="block projects">
                <h3>{t.labels.projects}</h3>

                {t.projects.map((project, i) => (
                  <article key={i}>
                    <p className="index">0{i + 1} / 03</p>

                    <p className="item-title">
                      {project.title}
                    </p>

                    <p className="meta">
                      {t.labels.role}: {project.role}
                      <br />
                      {project.date}
                    </p>

                    {project.details.map((line, j) => (
                      <p className="h4" key={j}>
                        {line}
                      </p>
                    ))}

                    {project.tech && (
                      <p className="h4">
                        <strong>
                          {t.labels.technologies}:{" "}
                        </strong>
                        {project.tech}
                      </p>
                    )}
                  </article>
                ))}
              </section>
            )}
          </section>

          <button
            className="side next"
            aria-label={t.next}
            disabled={page === 1}
            onClick={() => move(1)}
          >
            <span>→</span>
          </button>
        </div>
      </main>

      {/* FOOTER */}
      <footer>
        <span>PORTFOLIO</span>
        <span>0{page + 1} / 02</span>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<App />);