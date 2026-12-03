import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ACADEMICS_DROPDOWN_LINKS } from "../../data/navigation";
import "./Dropdown.css";

export default function AcademicsDropdown({ id, isOpen, onNavigate }) {
  return (
    <div
      id={id}
      className={`nav-dropdown ${isOpen ? "nav-dropdown--open" : ""}`}
      role="region"
      aria-label="Academics submenu"
    >
      <ul className="nav-dropdown__list">
        {ACADEMICS_DROPDOWN_LINKS.map((item) => (
          <li key={item.label}>
            <Link
              to={item.to}
              className="nav-dropdown__link"
              tabIndex={isOpen ? 0 : -1}
              onClick={onNavigate}
            >
              <span>{item.label}</span>
              <ArrowRight
                size={14}
                strokeWidth={2.2}
                className="nav-dropdown__arrow"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}