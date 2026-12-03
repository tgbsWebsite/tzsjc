import { Fragment } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  GraduationCap,
  BookOpen,
  TrendingUp,
  Image as ImageIcon,
} from "lucide-react";
import "./Hero.css";

const HERO_FEATURES = [
  
];

// Temporary dummy image — replace with official TZSJC campus photo later
const DUMMY_CAMPUS_IMAGE =
  "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1600&q=80";

function AnimatedWord({ children, className }) {
  return (
    <span className={className} aria-label={children}>
      {children.split("").map((letter, index) => (
        <span className="hero__animated-letter" style={{ "--letter-index": index }} key={`${letter}-${index}`} aria-hidden="true">
          {letter}
        </span>
      ))}
    </span>
  );
}

export default function Hero({ campusImage = DUMMY_CAMPUS_IMAGE }) {
  return (
    <>
    <section
      className="hero"
      aria-label="Welcome to Thakur Zagdu Singh Singh Junior College"
    >
      {/* Left Content Panel (~43% on Desktop) */}
      <div className="hero__left">
        {/* Clipped Background Layer for Watermark Only */}
        <div className="hero__bg-layer" aria-hidden="true">
          <svg
            className="hero__watermark"
            viewBox="0 0 220 300"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <polygon points="-30,80 125,135 -30,190" fill="currentColor" />
            <path
              d="M-30 148 L65 178 L65 295 L-30 295 Z"
              fill="currentColor"
              opacity="0.55"
            />
            <line
              x1="98"
              y1="126"
              x2="98"
              y2="215"
              stroke="currentColor"
              strokeWidth="7"
            />
            <path
              d="M82 246 C82 224 114 224 114 246 L114 260 L82 260 Z"
              fill="currentColor"
            />
          </svg>
        </div>

        <div className="hero__content hero__content--intro">
          {/* Eyebrow */}
          <div className="hero__eyebrow hero__intro-item">
            <span className="hero__eyebrow-text">WELCOME TO TZSJC</span>
            <span className="hero__eyebrow-line" aria-hidden="true" />
          </div>

          {/* Overlapping Editorial Headline */}
          <h1 className="hero__title hero__intro-item">
            <span className="hero__title-line">A Place to Learn,</span>
            <span className="hero__title-line">Grow &amp; Build</span>
            <span className="hero__title-line">
              Your{" "}
              <span className="hero__title-accent">
                <span className="hero__title-underline-wrap">
                  <AnimatedWord className="hero__brighter-word">Brighter</AnimatedWord>{" "}
                  <AnimatedWord className="hero__future-word">Future.</AnimatedWord>
                  <svg
                    className="hero__lime-underline"
                    viewBox="0 0 220 14"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 10 C68 4, 150 3, 217 8"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </span>
          </h1>

          {/* Primary CTA */}
          <div className="hero__cta-wrap hero__intro-item">
            <Link to="/admission" className="btn btn--primary hero__cta">
              <span>EXPLORE ADMISSIONS</span>
              <ArrowUpRight size={17} strokeWidth={2.4} aria-hidden="true" />
            </Link>
          </div>

        </div>
      </div>

      {/* Right Campus Image Panel (~57% on Desktop) */}
      <div className="hero__right">
        {campusImage ? (
          <img
            src={campusImage}
            alt="Thakur Zagdu Singh Singh Junior College campus"
            className="hero__image"
          />
        ) : (
          <div
            className="hero__placeholder"
            role="img"
            aria-label="Placeholder for official Thakur Zagdu Singh Singh Junior College campus photograph"
          >
            <div className="hero__placeholder-box">
              <ImageIcon size={40} strokeWidth={1.6} aria-hidden="true" />
              <p className="hero__placeholder-title">TZSJC Campus Photograph</p>
              <span className="hero__placeholder-note">
                Replace by passing your local image via{" "}
                <code>&lt;Hero campusImage=&#123;campusImg&#125; /&gt;</code>
              </span>
            </div>
          </div>
        )}
      </div>

      <aside className="hero__follow" aria-label="Follow us on social media">
        <span className="hero__follow-label">FOLLOW US:</span>
        <a href="#facebook" className="hero__follow-link" aria-label="Follow us on Facebook">FB</a>
        <a href="#instagram" className="hero__follow-link" aria-label="Follow us on Instagram">IN</a>
        <a href="#contact" className="hero__follow-link" aria-label="Contact us">CT</a>
      </aside>
    </section>
    <section className="hero-highlights" aria-label="Key college highlights">
      <div className="hero-highlights__inner">
        {HERO_FEATURES.map((feature, index) => {
          const IconComponent = feature.icon;
          return (
            <Fragment key={feature.id}>
              <div className="hero-feature">
                <IconComponent
                  size={28}
                  strokeWidth={1.7}
                  className="hero-feature__icon"
                  aria-hidden="true"
                />
                <p className="hero-feature__label">
                  {feature.lines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </p>
              </div>
              {index < HERO_FEATURES.length - 1 && (
                <span className="hero__feature-divider" aria-hidden="true" />
              )}
            </Fragment>
          );
        })}
      </div>
    </section>
    </>
  );
}
