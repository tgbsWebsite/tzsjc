import { Link } from "react-router-dom";
import {
  GraduationCap,
  Lightbulb,
  Monitor,
  ArrowUpRight,
} from "lucide-react";
import "./WhyChooseUs.css";

const WHY_CHOOSE_CARDS = [
  {
    id: "quality-education",
    icon: GraduationCap,
    titleLines: ["Quality", "Education"],
    description:
      "A strong academic foundation with a focus on concepts, skills and real-world application.",
    ctaLabel: "READ MORE",
    to: null, // Add route path once the corresponding page is created
  },
  {
    id: "all-round-development",
    icon: Lightbulb,
    titleLines: ["All-Round", "Student Development"],
    description:
      "Opportunities beyond academics through co-curricular, cultural and sports activities.",
    ctaLabel: "READ MORE",
    to: null,
  },
  {
    id: "career-readiness",
    icon: Monitor,
    titleLines: ["Career", "Readiness"],
    description:
      "Guidance, resources and exposure to help students make informed future choices.",
    ctaLabel: "READ MORE",
    to: null,
  },
];

export default function WhyChooseUs() {
  return (
    <section
      className="why-choose"
      aria-labelledby="why-choose-heading"
    >
      <div className="why-choose__container">
        {/* Centered Section Header */}
        <header className="why-choose__header">
          <div className="why-choose__eyebrow">
            <span className="why-choose__eyebrow-text">WHY CHOOSE TZSJC</span>
            <span className="why-choose__eyebrow-line" aria-hidden="true" />
          </div>

          <h2 id="why-choose-heading" className="why-choose__title">
            <span className="why-choose__title-line">
              <span>A Holistic Learning Experience</span>
            </span>
            <span className="why-choose__title-line">
              <span>
                for <span className="why-choose__title-accent">Future-Ready</span>{" "}
                Students
              </span>
            </span>
          </h2>
        </header>

        {/* Three Equal-Height Feature Cards */}
        <div className="why-choose__grid">
          {WHY_CHOOSE_CARDS.map((card) => {
            const IconComponent = card.icon;
            const fullTitle = card.titleLines.join(" ");

            return (
              <article key={card.id} className="why-choose__card">
                <div className="why-choose__icon-wrap" aria-hidden="true">
                  <IconComponent
                    size={54}
                    strokeWidth={1.6}
                    className="why-choose__icon"
                  />
                </div>

                <h3 className="why-choose__card-title">
                  {card.titleLines.map((line) => (
                    <span key={line} className="why-choose__card-title-line">
                      {line}
                    </span>
                  ))}
                </h3>

                <p className="why-choose__card-desc">{card.description}</p>

                <div className="why-choose__card-footer">
                  {card.to ? (
                    <Link
                      to={card.to}
                      className="why-choose__cta"
                      aria-label={`${card.ctaLabel} about ${fullTitle}`}
                    >
                      <span>{card.ctaLabel}</span>
                      <ArrowUpRight
                        size={16}
                        strokeWidth={2.4}
                        aria-hidden="true"
                      />
                    </Link>
                  ) : (
                    <button
                      type="button"
                      className="why-choose__cta"
                      aria-label={`${card.ctaLabel} about ${fullTitle}`}
                    >
                      <span>{card.ctaLabel}</span>
                      <ArrowUpRight
                        size={16}
                        strokeWidth={2.4}
                        aria-hidden="true"
                      />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
