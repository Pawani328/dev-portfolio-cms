import Link from "next/link";
import { FiArrowRight, FiArrowUpRight, FiGithub, FiLinkedin, FiMail, FiMapPin } from "react-icons/fi";
import type { ReactNode } from "react";
import { externalUrl, formatPeriod, type AboutData, type EducationData, type ExperienceData, type SiteData } from "@/lib/portfolio";

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link className="text-link" href={href}>{children} <FiArrowRight aria-hidden="true" /></Link>;
}

export function SectionHeading({ id, children, action }: { id: string; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="section-heading">
      <h2 id={id}>{children}</h2>
      {action}
    </div>
  );
}

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags" aria-label="Technologies">
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>
  );
}

export function Experience({ roles }: ExperienceData) {
  return (
    <ol className="experience-list">
      {roles.map(role => (
        <li className="experience-row" key={`${role.organization}-${role.title}`}>
          <div className="experience-date">
            <p>{formatPeriod(role)}</p>
            {role.type && <p>{role.type}</p>}
          </div>
          <div className="experience-description">
            <h3>{role.title}</h3>
            <p className="organization">{role.organization}</p>
            {role.department && <p className="muted">{role.department}</p>}
            {role.module && <p className="module">{role.module}</p>}
            {!!role.responsibilities?.length && (
              <ul className="detail-list">
                {role.responsibilities.map(item => <li key={item}>{item}</li>)}
              </ul>
            )}
            {!!role.technologies?.length && <Tags items={role.technologies} />}
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Education({ qualifications, certifications, achievements, activities }: EducationData) {
  return (
    <div className="education-grid">
      <div>
        <h3 className="small-heading">Education</h3>
        {qualifications.map(entry => (
          <article key={entry.institution} className="education-entry">
            <p className="date-label">{entry.period}</p>
            <h4>{entry.institution}</h4>
            {entry.qualification && <p>{entry.qualification}</p>}
            {entry.details.map(detail => <p className="muted" key={detail}>{detail}</p>)}
          </article>
        ))}
      </div>
      <div>
        <h3 className="small-heading">Certifications</h3>
        <ul className="credential-list">
          {certifications.map(certificate => {
            const href = externalUrl(certificate.url);
            return (
              <li key={certificate.title}>
                {href ? <a href={href}>{certificate.title} <FiArrowUpRight aria-hidden="true" /></a> : <p>{certificate.title}</p>}
                <span className="muted">{certificate.issuer}</span>
              </li>
            );
          })}
        </ul>
        <h3 className="small-heading achievement-heading">Achievement</h3>
        <ul className="credential-list">
          {achievements.map(achievement => <li key={achievement}>{achievement}</li>)}
        </ul>
      </div>
      <div className="activities">
        <h3 className="small-heading">Activities</h3>
        <ul>{activities.map(activity => <li key={activity}>{activity}</li>)}</ul>
      </div>
    </div>
  );
}

export function AboutCopy({ intro, sections }: AboutData) {
  return (
    <div className="about-copy">
      <p>{intro}</p>
      {sections.map(({ title, content }) => (
        <div key={title || content}>
          {title && <h3>{title}</h3>}
          <p>{content}</p>
        </div>
      ))}
    </div>
  );
}

export function SocialLinks({ github, linkedin }: Pick<SiteData, "github" | "linkedin">) {
  if (!github && !linkedin) return null;
  return (
    <div className="inline-links">
      {github && <a href={github}><FiGithub aria-hidden="true" /> GitHub <FiArrowUpRight aria-hidden="true" /></a>}
      {linkedin && <a href={linkedin}><FiLinkedin aria-hidden="true" /> LinkedIn <FiArrowUpRight aria-hidden="true" /></a>}
    </div>
  );
}

export function ContactPanel({ site, standalone = false }: { site: SiteData; standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <div className="contact-panel">
      <div>
        {!standalone && <p className="eyebrow">Contact</p>}
        <Heading id="contact-heading">Let’s connect.</Heading>
        <p>I’m open to graduate opportunities in software engineering, AI engineering, and research engineering.</p>
      </div>
      <div className="contact-links">
        <a className="contact-email" href={`mailto:${site.email}`}>
          <FiMail aria-hidden="true" /> <span>{site.email}</span> <FiArrowUpRight aria-hidden="true" />
        </a>
        <SocialLinks github={site.github} linkedin={site.linkedin} />
        {site.location && <p className="contact-location"><FiMapPin aria-hidden="true" /> {site.location}</p>}
      </div>
    </div>
  );
}
