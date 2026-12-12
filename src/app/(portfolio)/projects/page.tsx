import ProjectCard from "@/components/ProjectCard";
import { TextLink } from "@/components/PortfolioSections";
import { getProjects, getSite, pageMetadata } from "@/lib/public-portfolio";
import ProjectsClient from "./ProjectsClient";

const description = "Research, industry, and academic projects in machine learning, software engineering, and IoT.";
export const metadata = pageMetadata("/projects", "Projects", description);

export default function ProjectsPage() {
  const items = getProjects().map(project => ({
    slug: project.slug,
    filters: project.filters,
    card: <ProjectCard project={project} standalone />,
  }));
  const { github } = getSite();

  return (
    <div className="shell inner-page">
      <div className="page-heading">
        <h1>Projects</h1>
        <p>{description}</p>
      </div>
      <ProjectsClient items={items} />
      {github && <div className="page-end"><TextLink href={github}>More work on GitHub</TextLink></div>}
    </div>
  );
}
