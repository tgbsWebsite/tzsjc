import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Search,
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import { MAIN_NAV_LINKS } from "../../data/navigation";
import "../dropdowns/Dropdown.css";
import "./Navbar.css";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const navRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setOpenDropdown(null);
    setIsMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isDesktop = () => window.innerWidth > 1024;

  const handleCloseAll = () => {
    setOpenDropdown(null);
    setIsMenuOpen(false);
  };

  return (
    <header
      ref={navRef}
      className={`navbar ${isScrolled ? "navbar--scrolled" : ""}`}
    >
      <div className="container container--wide navbar__inner">
        <Link to="/" className="navbar__brand" aria-label="Thakur Zagdu Singh Junior College of Science, Commerce and Arts Home">
          <img
            src="/assets/logo/TZSJC%20Digital%20Logo%20Full@4x.png"
            alt="Thakur Zagdu Singh Junior College of Science, Commerce and Arts"
            className="navbar__logo-img"
          />
        </Link>
        {/* Center Navigation */}
        <nav
          className={`navbar__nav ${isMenuOpen ? "navbar__nav--open" : ""}`}
          aria-label="Primary navigation"
        >
          <ul className="navbar__list">
            {MAIN_NAV_LINKS.map((link) => {
              const hasDropdown = Array.isArray(link.children) && link.children.length > 0;
              const isDropdownOpen = openDropdown === link.label;
              const dropdownId = `dropdown-${link.label.toLowerCase().replace(/[^a-z0-9]/g, "-")}`;

              if (hasDropdown) {
                return (
                  <li
                    key={link.label}
                    className="navbar__item navbar__item--has-dropdown"
                    onMouseEnter={() => {
                      if (isDesktop()) setOpenDropdown(link.label);
                    }}
                    onMouseLeave={() => {
                      if (isDesktop()) setOpenDropdown(null);
                    }}
                  >
                    <button
                      type="button"
                      className={`navbar__link navbar__dropdown-trigger ${
                        isDropdownOpen ? "navbar__link--active" : ""
                      }`}
                      aria-haspopup="true"
                      aria-expanded={isDropdownOpen}
                      aria-controls={dropdownId}
                      onClick={() =>
                        setOpenDropdown((prev) =>
                          prev === link.label ? null : link.label
                        )
                      }
                      onFocus={() => {
                        if (isDesktop()) setOpenDropdown(link.label);
                      }}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        size={14}
                        strokeWidth={2.4}
                        className={`navbar__chevron ${
                          isDropdownOpen ? "navbar__chevron--rotated" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      id={dropdownId}
                      className={`nav-dropdown ${
                        isDropdownOpen ? "nav-dropdown--open" : ""
                      } ${link.alignRight ? "nav-dropdown--right" : ""}`}
                      role="region"
                      aria-label={`${link.label} submenu`}
                    >
                      <ul className="nav-dropdown__list">
                        {link.children.map((sub) => (
                          <li key={sub.label}>
                            <Link
                              to={sub.to}
                              className={`nav-dropdown__link ${
                                sub.highlight ? "nav-dropdown__link--highlight" : ""
                              }`}
                              tabIndex={isDropdownOpen ? 0 : -1}
                              onClick={handleCloseAll}
                            >
                              <span>{sub.label}</span>
                              {sub.highlight ? (
                                <ArrowUpRight
                                  size={14}
                                  strokeWidth={2.4}
                                  className="nav-dropdown__arrow"
                                  aria-hidden="true"
                                />
                              ) : (
                                <ArrowRight
                                  size={14}
                                  strokeWidth={2.2}
                                  className="nav-dropdown__arrow"
                                  aria-hidden="true"
                                />
                              )}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              }

              return (
                <li key={link.label} className="navbar__item">
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    className={({ isActive }) =>
                      `navbar__link ${isActive ? "navbar__link--active" : ""}`
                    }
                    onClick={handleCloseAll}
                  >
                    {link.label}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Actions */}
        <div className="navbar__actions">
          <button
            type="button"
            className="navbar__icon-btn"
            aria-label="Search website"
          >
            <Search size={19} strokeWidth={2.2} aria-hidden="true" />
          </button>

          <Link to="/admission" className="btn btn--primary navbar__cta">
            <ArrowUpRight size={15} strokeWidth={2.5} aria-hidden="true" />
            <span>ADMISSIONS OPEN</span>
          </Link>

          <button
            type="button"
            className="navbar__menu-toggle"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? (
              <X size={24} strokeWidth={2.2} aria-hidden="true" />
            ) : (
              <Menu size={24} strokeWidth={2.2} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
