import { notFound } from "next/navigation";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import { ProjectCover, ProjectLinks, ProjectStatus } from "@/components/ProjectCard";
import { Tags } from "@/components/PortfolioSections";
import { publicFile } from "@/lib/json-db";
import { formatPeriod } from "@/lib/portfolio";
import { getProjects, pageMetadata } from "@/lib/public-portfolio";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getProjects().map(({ slug }) => ({ slug }));
}

async function findProject(params: ProjectPageProps["params"]) {
  const { slug } = await params;
  return getProjects().find(project => project.slug === slug);
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const project = await findProject(params);
  if (!project) return { title: "Project not found" };

  const image = publicFile(project.image?.src);
  return pageMetadata(
    `/projects/${project.slug}`,
    project.title,
    project.shortDescription,
    image && project.image ? { url: image, alt: project.image.alt } : undefined,
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await findProject(params);
  if (!project) notFound();

  const ongoing = project.status?.toLowerCase() === "ongoing";
  const period = formatPeriod(project, ongoing);
  const type = project.type === "Private Client Project" && project.visibility === "private" ? undefined : project.type;

  return (
    <article className="shell inner-page">
      <Link className="text-link back-link" href="/projects"><FiArrowLeft aria-hidden="true" /> All projects</Link>
      <header className="page-heading detail-heading">
        <p className="eyebrow">{project.category}</p>
        <h1>{project.title}</h1>
        <p>{project.shortDescription}</p>
      </header>
      <div className="project-detail-grid">
        <div className="project-article">
          <section><h2>Overview</h2><p>{project.description}</p></section>
          {project.problem && <section><h2>Problem</h2><p>{project.problem}</p></section>}
          {project.approach && <section><h2>Technical approach</h2><p>{project.approach}</p></section>}
          {!!project.highlights?.length && (
            <section>
              <h2>{ongoing ? "Research objectives" : "Key features"}</h2>
              <ul className="detail-list">{project.highlights.map(item => <li key={item}>{item}</li>)}</ul>
            </section>
          )}
          {!!project.contributions?.length && (
            <section>
              <h2>My contributions</h2>
              <ul className="detail-list">{project.contributions.map(item => <li key={item}>{item}</li>)}</ul>
            </section>
          )}
        </div>
        <aside className="project-detail-aside" aria-label="Project information">
          <ProjectCover project={project} />
          <div className="project-detail-facts">
            <ProjectStatus project={project} />
            <dl>
              {type && <div><dt>Type</dt><dd>{type}</dd></div>}
              {project.team && <div><dt>Team</dt><dd>{project.team}</dd></div>}
              {period && <div><dt>Period</dt><dd>{period}</dd></div>}
            </dl>
            <h2 className="small-heading">Technologies</h2>
            <Tags items={project.technologies} />
            <div className="project-actions"><ProjectLinks project={project} /></div>
          </div>
        </aside>
      </div>
    </article>
  );
}
