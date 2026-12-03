import { useEffect, useRef } from "react";
import { Check } from "lucide-react";
import "./VisionMission.css";

/**
 * Central content configuration for the Vision & Mission section.
 */
const DEFAULT_VISION_MISSION_DATA = {
  eyebrow: "OUR PURPOSE",
  headingPrefix: "Our ",
  headingAccent: "Vision & Mission",
  subtitle:
    "Guiding young minds towards knowledge, character and a brighter future.",
  vision: {
    badge: "VISION",
    prefix: "To cultivate an ",
    highlight: "inclusive, inspiring learning environment",
    suffix:
      " where every student is valued, encouraged, and empowered to discover their unique strengths and build a strong foundation for lifelong success.",
  },
  mission: {
    badge: "MISSION",
    items: [
      {
        id: "academic-community",
        segments: [
          { text: "To establish a ", accent: false },
          { text: "vibrant academic community", accent: true },
          { text: " dedicated to ", accent: false },
          { text: "intellectual curiosity", accent: true },
          { text: ".", accent: false },
        ],
      },
      {
        id: "transformative-education",
        segments: [
          { text: "To deliver a ", accent: false },
          { text: "transformative education", accent: true },
          { text: " that cultivates ", accent: false },
          { text: "critical thinkers", accent: true },
          { text: ", ", accent: false },
          { text: "compassionate leaders", accent: true },
          { text: ", and ", accent: false },
          { text: "lifelong learners", accent: true },
          { text: ".", accent: false },
        ],
      },
      {
        id: "interdisciplinary-learning",
        segments: [
          { text: "To develop ", accent: false },
          { text: "students' potential", accent: true },
          { text: " and advance ", accent: false },
          { text: "interdisciplinary learning", accent: true },
          {
            text: " to address complex societal and global problems.",
            accent: false,
          },
        ],
      },
    ],
  },
};

export default function VisionMission({
  content = DEFAULT_VISION_MISSION_DATA,
}) {
  const sectionRef = useRef(null);
  const { eyebrow, headingPrefix, headingAccent, subtitle, vision, mission } =
    content;

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      node.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="vision-mission"
      className="vision-mission"
      aria-labelledby="vision-mission-heading"
    >
      <div className="vision-mission__container">
        {/* Centered Editorial Header */}
        <header className="vision-mission__header">
          <div className="vision-mission__eyebrow">
            <span className="vision-mission__eyebrow-text">{eyebrow}</span>
            <span className="vision-mission__eyebrow-line" aria-hidden="true" />
          </div>

          <h2 id="vision-mission-heading" className="vision-mission__title">
            <span className="vision-mission__title-prefix">
              {headingPrefix}
            </span>
            <span className="vision-mission__title-accent">
              {headingAccent}
            </span>
          </h2>

          <p className="vision-mission__subtitle">{subtitle}</p>
        </header>

        {/* Two Equal-Width Editorial Panels */}
        <div className="vision-mission__grid">
          {/* Left Panel: Vision */}
          <article
            className="vision-mission__panel vision-mission__panel--vision"
            aria-labelledby="vision-panel-badge"
          >
            <div className="vision-mission__panel-inner">
              <span
                id="vision-panel-badge"
                className="vision-mission__badge vision-mission__badge--vision"
              >
                {vision.badge}
              </span>

              <p className="vision-mission__statement">
                {vision.prefix}
                {vision.highlight}
                {vision.suffix}
              </p>
            </div>
          </article>

          {/* Right Panel: Mission */}
          <article
            className="vision-mission__panel vision-mission__panel--mission"
            aria-labelledby="mission-panel-badge"
          >
            <div className="vision-mission__panel-inner">
              <span
                id="mission-panel-badge"
                className="vision-mission__badge vision-mission__badge--mission"
              >
                {mission.badge}
              </span>

              <ul className="vision-mission__list">
                {mission.items.map((item) => (
                  <li key={item.id} className="vision-mission__list-item">
                    <span className="vision-mission__check" aria-hidden="true">
                      <Check size={14} strokeWidth={2.75} />
                    </span>

                    <span className="vision-mission__item-text">
                      {item.segments.map((segment, index) =>
                        segment.accent ? (
                          <strong
                            key={index}
                            className="vision-mission__item-emphasis"
                          >
                            {segment.text}
                          </strong>
                        ) : (
                          <span key={index}>{segment.text}</span>
                        )
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
