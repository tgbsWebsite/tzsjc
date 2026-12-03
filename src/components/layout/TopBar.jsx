import { Link } from "react-router-dom";
import { Phone, Mail } from "lucide-react";
import { TOP_BAR_LINKS, CONTACT_INFO } from "../../data/navigation";

export default function TopBar() {
  return (
    <div className="top-bar" role="region" aria-label="Utility links and contact">
      <div className="container container--wide top-bar__inner">
        <nav className="top-bar__links" aria-label="Quick links">
          {TOP_BAR_LINKS.map((item, index) => (
            <span key={item.to} className="top-bar__link-group">
              <Link to={item.to} className="top-bar__link">
                {item.label}
              </Link>
              {index < TOP_BAR_LINKS.length - 1 && (
                <span className="top-bar__divider" aria-hidden="true">
                  |
                </span>
              )}
            </span>
          ))}
        </nav>

        <div className="top-bar__contact">
          <a href={CONTACT_INFO.phone.href} className="top-bar__contact-item">
            <Phone size={14} strokeWidth={2.2} aria-hidden="true" />
            <span>{CONTACT_INFO.phone.label}</span>
          </a>
          <span className="top-bar__divider" aria-hidden="true">
            |
          </span>
          <a href={CONTACT_INFO.email.href} className="top-bar__contact-item">
            <Mail size={14} strokeWidth={2.2} aria-hidden="true" />
            <span>{CONTACT_INFO.email.label}</span>
          </a>
        </div>
      </div>
    </div>
  );
}