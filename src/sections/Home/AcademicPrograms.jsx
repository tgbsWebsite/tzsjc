import { useState } from "react";
import { ChevronDown } from "lucide-react";
import "./AcademicPrograms.css";

// Proposed placeholder pathways & imagery — update once TZSJC confirms official details and photography
const ACADEMIC_PROGRAMS = [
  {
    id: "science",
    number: "01.",
    title: "Science",
    description:
      "Build a strong foundation in core sciences and develop analytical, research and problem-solving skills.",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=80",
    imageAlt:
      "Placeholder photograph representing students conducting laboratory experiments in Science",
  },
  {
    id: "arts",
    number: "02.",
    title: "Arts",
    description:
      "Explore diverse subjects that build critical thinking, creativity and a deeper understanding of society.",
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=80",
    imageAlt:
      "Placeholder photograph representing students engaged in an Arts classroom discussion",
  },
  {
    id: "commerce",
    number: "03.",
    title: "Commerce",
    description:
      "Gain in-depth knowledge of business, finance, accounting and the modern economic environment.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80",
    imageAlt:
      "Placeholder photograph representing students studying finance, accounting and business concepts",
  },
];

export default function AcademicPrograms() {
  const [activeProgram, setActiveProgram] = useState(null);
  const [lastPreviewProgram, setLastPreviewProgram] = useState(
    ACADEMIC_PROGRAMS[0]
  );

  const handleActivate = (program) => {
    setActiveProgram(program);
    setLastPreviewProgram(program);
  };

  const handleRowClick = (program) => {
    setActiveProgram((prev) => (prev?.id === program.id ? null : program));
    setLastPreviewProgram(program);
  };

  const handleListMouseLeave = () => {
    setActiveProgram(null);
  };

  const previewProgram = activeProgram || lastPreviewProgram;

  return (
    <section
      className="academic-programs"
      aria-labelledby="academic-programs-heading"
    >
      <div className="academic-programs__container">
        {/* Centered Section Heading */}
        <header className="academic-programs__header">
          <div className="academic-programs__eyebrow">
            <span className="academic-programs__eyebrow-text">
              ACADEMIC PROGRAMS
            </span>
            <span
              className="academic-programs__eyebrow-line"
              aria-hidden="true"
            />
          </div>

          <h2
            id="academic-programs-heading"
            className="academic-programs__title"
          >
            Explore Our{" "}
            <span className="academic-programs__title-accent">
              Academic Pathways
            </span>
          </h2>
        </header>

        {/* Interactive Numbered Program List + Shared Hover Preview */}
        <div
          className="academic-programs__interactive-area"
          onMouseLeave={handleListMouseLeave}
        >
          <ol className="academic-programs__list">
            {ACADEMIC_PROGRAMS.map((program) => {
              const isActive = activeProgram?.id === program.id;

              return (
                <li
                  key={program.id}
                  className={`academic-programs__item${
                    isActive ? " is-active" : ""
                  }`}
                  onMouseEnter={() => handleActivate(program)}
                >
                  <button
                    type="button"
                    className="academic-programs__row-trigger"
                    aria-expanded={isActive}
                    onFocus={() => handleActivate(program)}
                    onClick={() => handleRowClick(program)}
                  >
                    <span
                      className="academic-programs__number"
                      aria-hidden="true"
                    >
                      {program.number}
                    </span>

                    <span className="academic-programs__row-body">
                      <span className="academic-programs__row-header">
                        <span className="academic-programs__row-title">
                          {program.title}
                        </span>
                        <ChevronDown
                          size={20}
                          strokeWidth={2}
                          className="academic-programs__mobile-chevron"
                          aria-hidden="true"
                        />
                      </span>

                      <span className="academic-programs__row-desc">
                        {program.description}
                      </span>
                    </span>
                  </button>

                  {/* Mobile Tap-to-Reveal Accordion Image (<= 767px only) */}
                  <div
                    className="academic-programs__mobile-media"
                    aria-hidden={!isActive}
                  >
                    <div className="academic-programs__mobile-media-inner">
                      <figure className="academic-programs__mobile-figure">
                        <img
                          src={program.image}
                          alt={program.imageAlt}
                          className="academic-programs__mobile-img"
                          loading="lazy"
                        />
                      </figure>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Single Shared Desktop/Tablet Overlapping Image Container */}
          <aside
            className={`academic-programs__preview${
              activeProgram ? " is-visible" : ""
            }`}
            aria-hidden={!activeProgram}
          >
            {previewProgram && (
              <figure className="academic-programs__preview-figure">
                <img
                  key={previewProgram.id}
                  src={previewProgram.image}
                  alt={previewProgram.imageAlt}
                  className="academic-programs__preview-img"
                />
              </figure>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}