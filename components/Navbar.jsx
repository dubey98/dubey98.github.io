import { useState } from "react";
import Link from "next/link";

const links = [
  { href: "/#projects", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/blogs", label: "Writing" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="site-nav content-width" aria-label="Main navigation">
        <Link className="wordmark" href="/" onClick={() => setOpen(false)}>
          SHIV<span className="wordmark-dot">.</span>DUBEY
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
        <div className={`nav-links ${open ? "nav-links-open" : ""}`} id="main-menu">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
