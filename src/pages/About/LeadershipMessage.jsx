import "./LeadershipMessage.css";

export default function LeadershipMessage({
  id = "chairman",
  pageTitle = "Chairman's Message",
  eyebrow = "CHAIRMAN'S MESSAGE",
  name = "Mr V.K Singh",
  role = "Chairman, Thakur Education Group",
  portraitSrc = "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=88",
  portraitAlt = "Chairman of Thakur Education Group",
  paragraphs = [
    "At Thakur Zagdu Singh Junior College, we believe that education is the foundation for a progressive and responsible society. Our aim is to provide students with a holistic learning environment that nurtures knowledge, character, creativity and a strong sense of social responsibility.",
    "We are committed to academic excellence, modern infrastructure and values-driven education, enabling our students to excel in higher studies and build meaningful careers. I am confident that TZSJC will continue to empower young minds to become confident, compassionate and contributing citizens of our nation.",
  ],
}) {
  const emblemPathId = `${id}-tzsjc-emblem-circle`;

  return (
    <main className="chairman-page">
      <section className="chairman-hero" aria-labelledby={`${id}-page-title`}>
        <div className="chairman-hero__shade" />
        <div className="chairman-wrap chairman-hero__content">
          <h1 id={`${id}-page-title`}>{pageTitle}</h1>
          <p>
            Home <span>›</span> {pageTitle}
          </p>
        </div>
      </section>

      <section className="chairman-wrap chairman-message">
        <div className="chairman-message__portrait-wrap">
          {/* Circular TZSJC Emblem */}
          <div className="chairman-message__seal" aria-hidden="true">
            <svg
              viewBox="0 0 140 140"
              className="chairman-message__seal-svg"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <path
                  id={emblemPathId}
                  d="M 70, 70 m -48, 0 a 48,48 0 1,1 96,0 a 48,48 0 1,1 -96,0"
                />
              </defs>

              <text className="chairman-message__seal-text">
                <textPath
                  href={`#${emblemPathId}`}
                  startOffset="50%"
                  textAnchor="middle"
                >
                  THAKUR ZAGDU SINGH JUNIOR COLLEGE • TZSJC •
                </textPath>
              </text>

              {/* Tilted Two-Tone Open Book Mark */}
              <g transform="translate(70, 70) rotate(-45)">
                {/* Left Maroon Cover */}
                <path
                  d="M -25 13 L -25 -14 C -19 -17, -11 -18, -4 -15"
                  fill="none"
                  stroke="#8C1D30"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Right Maroon Cover */}
                <path
                  d="M 25 13 L 25 -14 C 19 -17, 11 -18, 4 -15"
                  fill="none"
                  stroke="#8C1D30"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Left Page (Dark Charcoal) */}
                <path
                  d="M -2 -12 C -8 -16, -15 -16, -21 -13 L -21 12 C -15 9, -8 9, -2 13 Z"
                  fill="#222222"
                />
                {/* Right Page (Light Gray) */}
                <path
                  d="M 2 -12 C 8 -16, 15 -16, 21 -13 L 21 12 C 15 9, 8 9, 2 13 Z"
                  fill="#CFCFCF"
                />
              </g>
            </svg>
          </div>

          <img
            src={portraitSrc}
            alt={portraitAlt}
            className="chairman-message__portrait"
          />
        </div>

        <article className="chairman-message__content">
          <p className="chairman-message__eyebrow">{eyebrow}</p>
          <h2>{name}</h2>
          <p className="chairman-message__role">{role}</p>
          <span className="chairman-message__rule" />
          {paragraphs.map((text, index) => (
            <p key={index}>{text}</p>
          ))}
        </article>
      </section>
    </main>
  );
}