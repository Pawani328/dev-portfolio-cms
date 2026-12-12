import Link from "next/link";
import { FiArrowUpRight, FiGithub, FiLinkedin } from "react-icons/fi";
import type { SiteData } from "@/lib/portfolio";

export default function Footer({ site }: { site: SiteData }) {
  return (
    <footer className="site-footer">
      <div className="shell footer-row">
        <Link href="/" className="footer-name">{site.name}</Link>
        <div className="inline-links">
          {site.github && <a href={site.github} aria-label="GitHub"><FiGithub aria-hidden="true" /> GitHub</a>}
          {site.linkedin && <a href={site.linkedin} aria-label="LinkedIn"><FiLinkedin aria-hidden="true" /> LinkedIn</a>}
          <Link href="/contact">Contact <FiArrowUpRight aria-hidden="true" /></Link>
        </div>
      </div>
    </footer>
  );
}
