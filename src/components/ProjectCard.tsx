import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiArrowUpRight, FiGithub } from "react-icons/fi";
import { publicFile } from "@/lib/json-db";
import { externalUrl, type PortfolioProject } from "@/lib/portfolio";
import { Tags } from "./PortfolioSections";

const coverLabels = {
  research: "Adaptive quantization",
  "machine-learning": "Telecom recommendations",
  software: "ERP & point of sale",
  music: "Music streaming & discovery",
  iot: "Access control & monitoring",
};

export function ProjectCover({ project, wide = false }: { project: PortfolioProject; wide?: boolean }) {
  const src = publicFile(project.image?.src);
  return (
    <div className={`project-cover cover-${project.cover ?? "software"}`}>
      {src && project.image ? (
        <Image src={src} alt={project.image.alt} fill sizes={wide ? "(max-width: 700px) 100vw, 540px" : "(max-width: 700px) 100vw, 370px"} />
      ) : (
        <div className="cover-type" aria-hidden="true">
          {project.cover && <span>{coverLabels[project.cover]}</span>}
          <strong>{project.shortTitle || project.title}</strong>
        </div>
      )}
    </div>
  );
}

export function ProjectLinks({ project }: { project: PortfolioProject }) {
  if (project.visibility === "private") return null;
  const github = externalUrl(project.githubUrl, "github.com");
  const demo = externalUrl(project.demoUrl);

  return (
    <>
      {github && <a href={github} className="text-link" aria-label={`GitHub repository for ${project.title}`}><FiGithub aria-hidden="true" /> GitHub</a>}
      {demo && <a href={demo} className="text-link" aria-label={`Live demo for ${project.title}`}>Live demo <FiArrowUpRight aria-hidden="true" /></a>}
    </>
  );
}

export function ProjectStatus({ project }: { project: PortfolioProject }) {
  const privateLabel = project.type === "Private Client Project" ? "Private client project" : "Private project";
  return (
    <>
      {project.visibility === "private" && <span className="project-status">{privateLabel}</span>}
      {project.status && <span className="project-status">{project.status}</span>}
    </>
  );
}

export default function ProjectCard({ project, flagship = false, standalone = false }: {
  project: PortfolioProject;
  flagship?: boolean;
  standalone?: boolean;
}) {
  const Heading = standalone ? "h2" : "h3";
  return (
    <article className={`project-card${flagship ? " project-flagship" : ""}`}>
      <ProjectCover project={project} wide={flagship} />
      <div className="project-body">
        <div className="project-meta">
          <p className="eyebrow">{project.category}</p>
          <ProjectStatus project={project} />
        </div>
        <Heading>{project.title}</Heading>
        <p className="project-description">{project.shortDescription}</p>
        <Tags items={project.technologies} />
        <div className="project-actions">
          <Link href={`/projects/${project.slug}`} className="text-link" aria-label={`View project: ${project.title}`}>
            View project <FiArrowRight aria-hidden="true" />
          </Link>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
