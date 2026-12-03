import { ArrowUpRight } from "lucide-react";
import "./AdmissionsCTA.css";

/**
 * Central content & image configuration for the Admissions CTA section.
 * Replace placeholder photography with an official TZSJC student portrait
 * (e.g. /assets/images/admissions/student-portrait.jpg) when available.
 */
const DEFAULT_ADMISSIONS_CTA = {
  image: {
    src: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=1000&q=80",
    alt: "Placeholder portrait representing a smiling student holding books in a bright campus setting",
    objectPosition: "center 20%",
  },
};

export default function AdmissionsCTA({
  content = DEFAULT_ADMISSIONS_CTA,
  onEnquireClick,
}) {
  const {
    image,
  } = content;

  return (
    <section
      className="admissions-cta"
      aria-labelledby="admissions-cta-heading"
    >
      <div className="admissions-cta__surface">
        <div className="admissions-cta__container">
          {/* Left Column: Rectangular Student Photograph */}
          <div className="admissions-cta__media">
            <figure className="admissions-cta__figure">
              <img
                src={image.src}
                alt={image.alt}
                className="admissions-cta__img"
                style={{ objectPosition: image.objectPosition }}
                loading="lazy"
              />
            </figure>
          </div>

          {/* Right Column: Editorial Admissions Content & Actions */}
          <div className="admissions-cta__content">
            <h2 id="admissions-cta-heading" className="admissions-cta__title">
              Apply for <span className="admissions-cta__highlight">admission?</span>
            </h2>

            <p className="admissions-cta__description">
              A place to provide students with enough knowledge and skills in a
              complex world. Are you looking for exceptional education
              experience? TZSJC might be the place for you.
            </p>

            <form
              className="admissions-cta__subscribe"
              onSubmit={(event) => {
                event.preventDefault();
                onEnquireClick?.();
              }}
            >
              <label className="sr-only" htmlFor="admission-email">Email address</label>
              <input id="admission-email" type="email" placeholder="Email Address..." />
              <button type="submit">
                <span>SUBSCRIBE</span>
                <ArrowUpRight size={15} strokeWidth={2.4} aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
