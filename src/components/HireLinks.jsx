import { ArrowUpRight } from "lucide-react";
import { site } from "../config/site";
import BrandIcon from "./BrandIcon";

const PLATFORMS = [
  { key: "upwork", label: "Upwork", iconSize: 18 },
  { key: "fiverr", label: "Fiverr", iconSize: 22 },
];

/** "Hire me on" buttons for freelance platforms. Fiverr shows without a link until its URL is set in site.js. */
export default function HireLinks() {
  const items = PLATFORMS.filter((p) => site.contact[p.key] !== undefined);
  if (!items.length) return null;
  return (
    <div className="hire">
      <span className="hire-label">Hire me on</span>
      <ul className="hire-list">
        {items.map((p) => {
          const url = site.contact[p.key];
          const inner = (
            <>
              <span className="hire-icon" aria-hidden="true">
                <BrandIcon name={p.key} size={p.iconSize} />
              </span>
              {p.label}
              {url ? <ArrowUpRight className="hire-arrow" size={16} aria-hidden="true" /> : null}
            </>
          );
          return (
            <li key={p.key}>
              {url ? (
                <a className={`hire-btn is-${p.key}`} href={url} target="_blank" rel="noopener noreferrer" aria-label={`Hire ${site.identity.fullName} on ${p.label}`}>
                  {inner}
                </a>
              ) : (
                <span className={`hire-btn is-${p.key}`}>{inner}</span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
