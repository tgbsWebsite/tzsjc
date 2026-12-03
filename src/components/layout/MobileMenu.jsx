import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight, X } from "lucide-react";
import { MAIN_NAV_LINKS, TOP_BAR_LINKS } from "../../data/navigation";
import "./MobileMenu.css";

export default function MobileMenu({ isOpen, onClose }) {
  return (
    <div
      id="mobile-navigation-drawer"
      className={`mobile-menu ${isOpen ? "mobile-menu--open" : ""}`}
      aria-hidden={!isOpen}
    >
      <div className="mobile-menu__backdrop" onClick={onClose} />

      <aside className="mobile-menu__drawer" aria-label="Mobile navigation">
        <div className="mobile-menu__header">
          <span className="mobile-menu__title">TZSJC Menu</span>
          <button
            type="button"
            className="mobile-menu__close"
            aria-label="Close mobile menu"
            onClick={onClose}
          >
            <X size={22} strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div>

        <nav className="mobile-menu__nav">
          <ul className="mobile-menu__list">
            {MAIN_NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  className={({ isActive }) =>
                    `mobile-menu__link ${isActive ? "mobile-menu__link--active" : ""}`
                  }
                  onClick={onClose}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mobile-menu__utility">
          {TOP_BAR_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="mobile-menu__utility-link"
              onClick={onClose}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="mobile-menu__footer">
          <Link
            to="/admissions"
            className="btn btn--primary mobile-menu__cta"
            onClick={onClose}
          >
            <ArrowUpRight size={16} strokeWidth={2.5} aria-hidden="true" />
            <span>ADMISSIONS OPEN</span>
          </Link>
        </div>
      </aside>
    </div>
  );
}