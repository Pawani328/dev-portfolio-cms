import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiMapPin } from "react-icons/fi";
import { readJson } from "@/lib/json-db";
import { getProjects, getSite } from "@/lib/public-portfolio";
import ProjectCard from "@/components/ProjectCard";
import ResumeLink from "@/components/ResumeLink";
import SkillsGrid from "@/components/SkillsGrid";
import { AboutCopy, ContactPanel, Education, Experience, SectionHeading, SocialLinks, TextLink } from "@/components/PortfolioSections";

export function generateMetadata(): Metadata {
  const site = getSite();
  const images = site.portraitPath ? [{ url: site.portraitPath, alt: `Portrait of ${site.name}` }] : [];
  return {
    description: site.hero,
    alternates: { canonical: "/" },
    openGraph: {
      title: `${site.name} | Engineering Portfolio`,
      description: site.hero,
      siteName: site.name,
      type: "website",
      url: "/",
      images,
    },
    twitter: { card: images.length ? "summary_large_image" : "summary", images },
  };
}

export default function HomePage() {
  const site = getSite();
  const about = readJson("about.json");
  const featured = getProjects().filter(project => project.featured).slice(0, 3);

  return (
    <>
      <section className={`shell hero${site.portraitPath ? "" : " hero-text-only"}`} aria-labelledby="hero-headline">
        <div className="hero-copy">
          <p className="hero-name">{site.name}</p>
          <p className="hero-role">{site.title}</p>
          <h1 id="hero-headline">{site.headline}</h1>
          <p className="hero-description">{site.hero}</p>
          {site.availability && <p className="availability"><span aria-hidden="true" /> {site.availability}</p>}
          <div className="hero-actions">
            <Link href="/projects" className="button button-primary">Explore My Projects <FiArrowRight aria-hidden="true" /></Link>
            <ResumeLink href={site.resumePath} className="button button-outline" />
          </div>
          <SocialLinks github={site.github} linkedin={site.linkedin} />
        </div>
        {site.portraitPath && (
          <figure className="hero-portrait">
            <div className="portrait-image">
              <Image src={site.portraitPath} alt={`Portrait of ${site.name}`} fill sizes="(max-width: 700px) 90vw, (max-width: 1000px) 40vw, 430px" preload />
            </div>
            <figcaption>
              <span>University of Moratuwa</span>
              {site.location && <span><FiMapPin aria-hidden="true" /> {site.location}</span>}
            </figcaption>
          </figure>
        )}
      </section>

      <section id="experience" className="shell home-section" aria-labelledby="experience-heading">
        <SectionHeading id="experience-heading">Experience</SectionHeading>
        <Experience {...readJson("experience.json")} />
      </section>

      {!!featured.length && (
        <section className="shell home-section" aria-labelledby="featured-heading">
          <SectionHeading id="featured-heading" action={<TextLink href="/projects">All projects</TextLink>}>Featured projects</SectionHeading>
          <div className="featured-grid">
            {featured.map((project, index) => <ProjectCard project={project} flagship={index === 0} key={project.slug} />)}
          </div>
        </section>
      )}

      <section className="shell home-section" aria-labelledby="skills-heading">
        <SectionHeading id="skills-heading">Technical skills</SectionHeading>
        <SkillsGrid {...readJson("skills.json")} />
      </section>

      <section className="shell home-section" aria-labelledby="education-heading">
        <SectionHeading id="education-heading">Education & credentials</SectionHeading>
        <Education {...readJson("education.json")} />
      </section>

      <section className="shell home-section about-section" aria-labelledby="about-heading">
        <SectionHeading id="about-heading">{about.headline}</SectionHeading>
        <AboutCopy {...about} />
      </section>

      <section className="shell home-contact" aria-labelledby="contact-heading">
        <ContactPanel site={site} />
      </section>
    </>
  );
}
