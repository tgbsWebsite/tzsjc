import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ADMISSIONS_DROPDOWN_LINKS } from "../../data/navigation";
import "./Dropdown.css";

export default function AdmissionsDropdown({ id, isOpen, onNavigate }) {
  return (
    <div
      id={id}
      className={`nav-dropdown ${isOpen ? "nav-dropdown--open" : ""}`}
      role="region"
      aria-label="Admissions submenu"
    >
      <ul className="nav-dropdown__list">
        {ADMISSIONS_DROPDOWN_LINKS.map((item) => (
          <li key={item.label}>
            <Link
              to={item.to}
              className={`nav-dropdown__link ${
                item.highlight ? "nav-dropdown__link--highlight" : ""
              }`}
              tabIndex={isOpen ? 0 : -1}
              onClick={onNavigate}
            >
              <span>{item.label}</span>
              {item.highlight ? (
                <ArrowUpRight
                  size={15}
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
  );
}