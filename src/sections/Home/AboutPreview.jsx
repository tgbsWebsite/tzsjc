import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import "./AboutPreview.css";

// Temporary placeholder URLs — replace with official TZSJC student photographs
const PLACEHOLDER_IMAGES = {
  primary:
    "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80",
  secondary:
    "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80",
};

export default function AboutPreview({
  primaryImage = PLACEHOLDER_IMAGES.primary,
  secondaryImage = PLACEHOLDER_IMAGES.secondary,
}) {
  return (
    <section
      className="about-preview"
      aria-labelledby="about-preview-heading"
    >
      <div className="about-preview__container">
        {/* Left Column (~42%): Overlapping Student Photographs & Circular Emblem */}
        <div className="about-preview__media">
          {/* Upper-Left Portrait Photograph */}
          <figure className="about-preview__photo about-preview__photo--primary">
            <img
              src={primaryImage}
              alt="Placeholder for Thakur Zagdu Singh Singh Junior College students studying together"
              className="about-preview__img"
              loading="lazy"
            />
          </figure>

          {/* Circular TZSJC Emblem positioned above/between the photographs */}
          <div className="about-preview__emblem" aria-hidden="true">
            <svg
              viewBox="0 0 140 140"
              className="about-preview__emblem-svg"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <path
                  id="tzsjc-emblem-circle"
                  d="M 70, 70 m -48, 0 a 48,48 0 1,1 96,0 a 48,48 0 1,1 -96,0"
                />
              </defs>

              <text className="about-preview__emblem-text">
                <textPath
                  href="#tzsjc-emblem-circle"
                  startOffset="50%"
                  textAnchor="middle"
                >
                •  Thakur Zagdu Singh Junior college of Science, Commerce and Arts 
  • TZSJC •
                </textPath>
              </text>

              {/* Center Open Book Mark */}
              <g
                transform="translate(46, 51)"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M24 8 C19 4, 11 4, 4 6 L4 34 C11 32, 19 32, 24 36" />
                <path d="M24 8 C29 4, 37 4, 44 6 L44 34 C37 32, 29 32, 24 36" />
                <line x1="24" y1="8" x2="24" y2="36" />
                <path
                  d="M24 8 C29 4, 37 4, 44 6"
                  stroke="var(--color-electric-lime, #C6F02E)"
                  strokeWidth="2"
                />
              </g>
            </svg>
          </div>

          {/* Lower-Right Overlapping Portrait Photograph */}
          <figure className="about-preview__photo about-preview__photo--secondary">
            <img
              src={secondaryImage}
              alt="Placeholder for Thakur Zagdu Singh Junior college of Science, Commerce and Arts 
 student on campus"
              className="about-preview__img"
              loading="lazy"
            />
          </figure>
        </div>

        {/* Right Column (~58%): Editorial Content */}
        <div className="about-preview__content">
          {/* Eyebrow */}
          <div className="about-preview__eyebrow">
            <span className="about-preview__eyebrow-text">ABOUT TZSJC</span>
            <span className="about-preview__eyebrow-line" aria-hidden="true" />
          </div>

          {/* Editorial Headline */}
          <h2 id="about-preview-heading" className="about-preview__title">
            More Than Education.
            <br />
            A Foundation for{" "}
            <span className="about-preview__title-accent">the Future</span>.
          </h2>

          {/* Description */}
          <p className="about-preview__description">
            Get to know Thakur Zagdu Singh Singh Junior College, its educational approach,
learning environment and commitment to student development.
          </p>

          {/* Highlighted Statement */}
          <blockquote className="about-preview__highlight">
            A focused and supportive environment for students to learn, grow and
            achieve their aspirations.
          </blockquote>

          {/* CTA Button */}
          <div className="about-preview__cta-wrap">
            <Link to="/about" className="btn btn--primary about-preview__cta">
              <span>DISCOVER OUR COLLEGE</span>
              <ArrowUpRight size={17} strokeWidth={2.4} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}