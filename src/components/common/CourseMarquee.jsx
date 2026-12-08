import { GraduationCap } from "lucide-react";
import "./CourseMarquee.css";

// Proposed labels — update this central array once official streams are confirmed
const DEFAULT_MARQUEE_ITEMS = [
  { id: "SCIENCE", label: "SCIENCE", variant: "solid" },
  { id: "arts", label: "ARTS", variant: "outline" },
  { id: "commerce", label: "COMMERCE", variant: "outline" },
];
export default function CourseMarquee({ items = DEFAULT_MARQUEE_ITEMS, tone = "light" }) {
  const renderGroup = (groupKey, isHidden = false) => (
    <div className="course-marquee__group" aria-hidden={isHidden || undefined}>
      {items.map((item) => (
        <div key={`${groupKey}-${item.id}`} className="course-marquee__item">
          <span
            className={`course-marquee__label course-marquee__label--${item.variant}`}
          >
            {item.label}
          </span>
          <GraduationCap
            className="course-marquee__icon"
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </div>
      ))}
    </div>
  );

  return (
    <section
      className={`course-marquee ${tone === "red" ? "course-marquee--red" : ""}`}
      aria-label="Academic areas and student life highlights"
    >
      <div className="course-marquee__track">
        {renderGroup("primary", false)}
        {renderGroup("duplicate", true)}
      </div>
    </section>
  );
}
