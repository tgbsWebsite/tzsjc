import { Link, useLocation } from "react-router-dom";
import {
  Instagram,
  Youtube,
  Linkedin,
  Facebook,
  Phone,
  Mail,
  MapPin,
  GraduationCap,
} from "lucide-react";
import "./Footer.css";

/**
 * Central configuration for the TZSJC Footer.
 * - Replace null URLs/hrefs and placeholder contact strings once official
 *   details are confirmed by Thakur Zagdu Singh Junior College of Science, Commerce and Arts.
 */
const DEFAULT_FOOTER_DATA = {
  collegeName: "Thakur Zagdu Singh Junior College of Science, Commerce and Arts",
  description:
    "A newly established junior college dedicated to creating meaningful learning opportunities, encouraging curiosity and supporting the academic and personal growth of young minds.",
  logoSrc: null, // Set to "/assets/logo/tzsjc-logo.png" once the official logo file is added
  logoAlt: "Thakur Zagdu Singh Junior College of Science, Commerce and Arts Logo",
  backgroundImage: null, // Set to "/assets/images/campus-footer.jpg" once an official campus photo is available

  socialLinks: [
    {
      id: "instagram",
      label: "Thakur Zagdu Singh Junior College of Science, Commerce and Arts on Instagram",
      url: null, // Add official Instagram URL when confirmed
      Icon: Instagram,
    },
    {
      id: "youtube",
      label: "Thakur Zagdu Singh Junior College of Science, Commerce and Arts on YouTube",
      url: null, // Add official YouTube URL when confirmed
      Icon: Youtube,
    },
    {
      id: "linkedin",
      label: "Thakur Zagdu Singh Junior College of Science, Commerce and Arts on LinkedIn",
      url: null, // Add official LinkedIn URL when confirmed
      Icon: Linkedin,
    },
    {
      id: "facebook",
      label: "Thakur Zagdu Singh Junior College of Science, Commerce and Arts on Facebook",
      url: null, // Add official Facebook URL when confirmed
      Icon: Facebook,
    },
  ],

  quickLinks: [
    {
      id: "home",
      label: "Home",
      to: "/",
      scrollToTop: true,
    },
    {
      id: "about-us",
      label: "About Us",
      sectionSelectors: ["#about-tzsjc", '[aria-labelledby*="about"]'],
      to: null,
    },
    {
      id: "why-choose-tzsjc",
      label: "Why Choose TZSJC",
      sectionSelectors: ["#why-choose-tzsjc", '[aria-labelledby*="why-choose"]'],
      to: null,
    },
    {
      id: "academic-programs",
      label: "Academic Programs",
      sectionSelectors: [
        "#academic-programs",
        '[aria-labelledby="academic-programs-heading"]',
      ],
      to: null,
    },
    {
      id: "admissions",
      label: "Admissions",
      to: "/admission",
    },
    {
      id: "campus-life",
      label: "Campus Life",
      sectionSelectors: [
        "#campus-life",
        '[aria-labelledby="campus-life-heading"]',
      ],
      to: null,
    },
    {
      id: "contact-us",
      label: "Contact Us",
      to: null, // Set to "/contact" once the Contact route is added to App.jsx
    },
  ],

  studentResources: [
    {
      id: "notices",
      label: "Notices",
      to: null, // Set route or PDF path once confirmed
    },
    {
      id: "academic-calendar",
      label: "Academic Calendar",
      to: null,
    },
    {
      id: "downloads",
      label: "Downloads",
      to: null,
    },
    {
      id: "faqs",
      label: "FAQs",
      to: null,
    },
    {
      id: "student-support",
      label: "Student Support",
      to: null,
    },
  ],

  contactItems: [
    {
      id: "phone",
      sublabel: "Call Us",
      value: "[Official Phone Number — Pending Confirmation]",
      href: null, // Set to "tel:+91XXXXXXXXXX" once official number is confirmed
      Icon: Phone,
    },
    {
      id: "email",
      sublabel: "Email Us",
      value: "[Official Email Address — Pending Confirmation]",
      href: null, // Set to "mailto:info@..." once official email is confirmed
      Icon: Mail,
    },
    {
      id: "address",
      sublabel: "Campus Address",
      value: "[Official Campus Address — Pending Confirmation]",
      href: null, // Set to verified Google Maps URL once confirmed
      isExternal: true,
      Icon: MapPin,
    },
  ],

  copyright: "© 2026 Thakur Zagdu Singh Junior College of Science, Commerce and Arts. All rights reserved.",
  legalLinks: [
    {
      id: "privacy-policy",
      label: "Privacy Policy",
      to: null, // Set to "/privacy-policy" once the page route exists
    },
    {
      id: "terms-of-use",
      label: "Terms of Use",
      to: null, // Set to "/terms-of-use" once the page route exists
    },
  ],
};

export default function Footer({ data = DEFAULT_FOOTER_DATA }) {
  const location = useLocation();
  const {
    collegeName,
    description,
    logoSrc,
    logoAlt,
    backgroundImage,
    socialLinks,
    quickLinks,
    studentResources,
    contactItems,
    copyright,
    legalLinks,
  } = data;

  const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const handleHomeClick = (event) => {
    if (location.pathname === "/") {
      event.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    }
  };

  const handleSectionScroll = (selectors) => {
    if (!selectors || typeof document === "undefined") return;
    for (const selector of selectors) {
      const target = document.querySelector(selector);
      if (target) {
        target.scrollIntoView({
          behavior: prefersReducedMotion() ? "auto" : "smooth",
          block: "start",
        });
        break;
      }
    }
  };

  const hasMountedSection = (selectors) => {
    if (!selectors || typeof document === "undefined") return false;
    return selectors.some((selector) =>
      Boolean(document.querySelector(selector))
    );
  };

  const renderQuickLink = (item) => {
    if (item.to) {
      return (
        <Link
          to={item.to}
          className="site-footer__link"
          onClick={item.scrollToTop ? handleHomeClick : undefined}
        >
          {item.label}
        </Link>
      );
    }

    if (item.sectionSelectors && hasMountedSection(item.sectionSelectors)) {
      return (
        <button
          type="button"
          className="site-footer__link site-footer__link--btn"
          onClick={() => handleSectionScroll(item.sectionSelectors)}
        >
          {item.label}
        </button>
      );
    }

    return (
      <span className="site-footer__link site-footer__link--pending">
        {item.label}
      </span>
    );
  };

  const renderResourceLink = (item) => {
    if (item.to) {
      return (
        <Link to={item.to} className="site-footer__link">
          {item.label}
        </Link>
      );
    }

    if (item.href) {
      return (
        <a
          href={item.href}
          className="site-footer__link"
          target="_blank"
          rel="noopener noreferrer"
        >
          {item.label}
        </a>
      );
    }

    return (
      <span className="site-footer__link site-footer__link--pending">
        {item.label}
      </span>
    );
  };

  return (
    <footer className={`site-footer ${location.pathname !== "/" ? "site-footer--internal" : ""}`}>
      {/* Configurable Background Layer (Subtle Architectural/Campus Backdrop) */}
      <div
        className="site-footer__bg"
        style={
          backgroundImage
            ? { backgroundImage: `url(${backgroundImage})` }
            : undefined
        }
        aria-hidden="true"
      />
      <div className="site-footer__overlay" aria-hidden="true" />

      <div className="site-footer__container">
        {/* Top 4-Column Content Grid */}
        <div className="site-footer__grid">
          {/* Column 1: About TZSJC */}
          <div className="site-footer__col site-footer__col--about">
            <h2 className="site-footer__heading">{collegeName}</h2>
            <span className="site-footer__accent-line" aria-hidden="true" />

            <p className="site-footer__description">{description}</p>

            <ul
              className="site-footer__socials"
              aria-label="Social media channels"
            >
              {socialLinks.map(({ id, label, url, Icon }) => (
                <li key={id} className="site-footer__social-item">
                  {url ? (
                    <a
                      href={url}
                      className="site-footer__social-link"
                      aria-label={label}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Icon size={18} strokeWidth={1.9} aria-hidden="true" />
                    </a>
                  ) : (
                    <span
                      className="site-footer__social-link site-footer__social-link--pending"
                      aria-label={`${label} (Official link pending)`}
                      title="Official social profile pending confirmation"
                    >
                      <Icon size={18} strokeWidth={1.9} aria-hidden="true" />
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Quick Links */}
          <nav
            className="site-footer__col"
            aria-labelledby="footer-quick-links-heading"
          >
            <h2
              id="footer-quick-links-heading"
              className="site-footer__heading"
            >
              Quick Links
            </h2>
            <span className="site-footer__accent-line" aria-hidden="true" />

            <ul className="site-footer__list">
              {quickLinks.map((item) => (
                <li key={item.id} className="site-footer__list-item">
                  {renderQuickLink(item)}
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: Student Resources */}
          <nav
            className="site-footer__col"
            aria-labelledby="footer-resources-heading"
          >
            <h2
              id="footer-resources-heading"
              className="site-footer__heading"
            >
              Student Resources
            </h2>
            <span className="site-footer__accent-line" aria-hidden="true" />

            <ul className="site-footer__list">
              {studentResources.map((item) => (
                <li key={item.id} className="site-footer__list-item">
                  {renderResourceLink(item)}
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 4: Get in Touch */}
          <div className="site-footer__col site-footer__col--contact">
            <h2 className="site-footer__heading">Get in Touch</h2>
            <span className="site-footer__accent-line" aria-hidden="true" />

            <address className="site-footer__contact-list">
              {contactItems.map(
                ({ id, sublabel, value, href, isExternal, Icon }) => (
                  <div key={id} className="site-footer__contact-item">
                    <span
                      className="site-footer__contact-icon"
                      aria-hidden="true"
                    >
                      <Icon size={20} strokeWidth={1.9} />
                    </span>

                    <div className="site-footer__contact-body">
                      {href ? (
                        <a
                          href={href}
                          className="site-footer__contact-value site-footer__contact-value--link"
                          target={isExternal ? "_blank" : undefined}
                          rel={isExternal ? "noopener noreferrer" : undefined}
                        >
                          {value}
                        </a>
                      ) : (
                        <span className="site-footer__contact-value">
                          {value}
                        </span>
                      )}
                      <span className="site-footer__contact-sublabel">
                        {sublabel}
                      </span>
                    </div>
                  </div>
                )
              )}
            </address>
          </div>
        </div>

        {/* Bottom Copyright & Brand Bar */}
        <div className="site-footer__bottom">
          {/* Left: Official Logo or Temporary Text Brand Treatment */}
          <div className="site-footer__brand">
            <Link
              to="/"
              className="site-footer__brand-link"
              onClick={handleHomeClick}
              aria-label="Thakur Zagdu Singh Junior College of Science, Commerce and Arts Home"
            >
              {logoSrc ? (
                <img
                  src={logoSrc}
                  alt={logoAlt}
                  className="site-footer__logo-img"
                />
              ) : (
                <span className="site-footer__brand-mark">
                  <GraduationCap
                    size={28}
                    strokeWidth={1.75}
                    className="site-footer__brand-icon"
                    aria-hidden="true"
                  />
                  <span
                    className="site-footer__brand-divider"
                    aria-hidden="true"
                  />
                  <span className="site-footer__brand-acronym">TZSJC</span>
                  <span
                    className="site-footer__brand-divider"
                    aria-hidden="true"
                  />
                  <span className="site-footer__brand-full">
                    <span>THAKUR ZAGDU SINGH</span>
                    <span>JUNIOR COLLEGE</span>
                  </span>
                </span>
              )}
            </Link>
          </div>

          {/* Right: Copyright & Legal Links */}
          <div className="site-footer__legal">
            <p className="site-footer__copyright">{copyright}</p>
            <p className="site-footer__developer">
              Developed by <span>ZCT Marketing Team</span>
            </p>

            {legalLinks.length > 0 && (
              <ul className="site-footer__legal-list">
                {legalLinks.map((item) => (
                  <li key={item.id} className="site-footer__legal-item">
                    {item.to ? (
                      <Link to={item.to} className="site-footer__legal-link">
                        {item.label}
                      </Link>
                    ) : (
                      <span className="site-footer__legal-link site-footer__legal-link--pending">
                        {item.label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
