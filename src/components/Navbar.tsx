"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import ResumeLink from "./ResumeLink";
import ThemeToggle from "./ThemeToggle";

const items = [
  { href: "/", label: "Home" },
  { href: "/#experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar({ name, resumePath }: { name: string; resumePath?: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const initials = name.split(/\s+/).filter(Boolean).map(word => word[0]).slice(0, 2).join("");

  function isActive(href: string) {
    return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
  }

  function navigationLinks() {
    return items.map(({ href, label }) => (
      <Link href={href} key={href} aria-current={isActive(href) ? "page" : undefined} onClick={() => setOpen(false)}>
        {label}
      </Link>
    ));
  }

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <div className="shell header-row">
        <Link href="/" className="wordmark" onClick={() => setOpen(false)}>
          <span aria-hidden="true">{initials}</span>
          {name}
        </Link>
        <nav className="nav-desktop" aria-label="Main navigation">
          {navigationLinks()}
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <ResumeLink href={resumePath} className="button button-outline header-cv" />
          <button
            type="button"
            className="icon-button menu-toggle"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
            ref={toggle}
          >
            {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav className="shell nav-mobile" id="mobile-navigation" aria-label="Mobile navigation" hidden={!open}>
        {navigationLinks()}
        <ResumeLink href={resumePath} className="button button-outline" />
      </nav>
    </header>
  );
}
