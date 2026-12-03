import "./CampusLife.css";

/**
 * Central image configuration for Campus Life / Beyond Classrooms.
 * Replace placeholder URLs with official TZSJC photography placed in:
 *   /assets/images/campus-life/campus-classroom.jpg
 *   /assets/images/campus-life/campus-sports.jpg
 *   /assets/images/campus-life/campus-students.jpg
 *   /assets/images/campus-life/campus-cultural.jpg
 */
const DEFAULT_CAMPUS_LIFE_DATA = {
  heading: "CAMPUS OVERVIEW / CAMPUS OVERVIEW ",
  mainBanner: {
    id: "classroom-collaboration",
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1800&q=80",
    alt: "Placeholder photograph representing students collaborating during a classroom learning session",
    objectPosition: "center 32%",
  },
  collage: [
    {
      id: "sports-activities",
      slot: "left",
      src: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80",
      alt: "Placeholder photograph representing students participating in outdoor sports activities",
      objectPosition: "center 25%",
    },
    {
      id: "campus-socialising",
      slot: "center",
      src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
      alt: "Placeholder photograph representing students walking together and socialising on campus",
      objectPosition: "center 22%",
    },
    {
      id: "cultural-events",
      slot: "right",
      src: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=900&q=80",
      alt: "Placeholder photograph representing students participating in cultural and extracurricular activities",
      objectPosition: "center 25%",
    },
  ],
};

export default function CampusLife({ content = DEFAULT_CAMPUS_LIFE_DATA }) {
  const { heading, mainBanner, collage } = content;

  return (
    <section
      className="campus-life"
      aria-labelledby="campus-life-heading"
    >
      {/* Part A: Full-Width Main Photograph with Outlined Editorial Heading */}
      <div className="campus-life__banner">
        <img
          src={mainBanner.src}
          alt={mainBanner.alt}
          className="campus-life__banner-img"
          style={{ objectPosition: mainBanner.objectPosition }}
        />

        <div className="campus-life__banner-overlay" aria-hidden="true" />

        <div className="campus-life__heading-wrap">
          <h2 id="campus-life-heading" className="campus-life__heading">
            {heading}
          </h2>
        </div>
      </div>

      {/* Part B: Three-Photo Overlapping Editorial Collage */}
      <div className="campus-life__collage-wrap">
        <div className="campus-life__collage">
          {collage.map((photo) => (
            <figure
              key={photo.id}
              className={`campus-life__collage-item campus-life__collage-item--${photo.slot}`}
            >
              <div className="campus-life__collage-frame">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="campus-life__collage-img"
                  style={{ objectPosition: photo.objectPosition }}
                  loading="lazy"
                />
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}