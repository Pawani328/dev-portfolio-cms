import { readJson } from "@/lib/json-db";
import { adminPath } from "@/lib/admin-path";
import { TextLink } from "@/components/PortfolioSections";

export default function AdminDashboard() {
  const { projects } = readJson("projects.json");
  const { categories } = readJson("skills.json");
  const { posts } = readJson("blog.json");

  return (
    <div className="cms-page">
      <h1>Dashboard</h1>
      <div className="cms-tiles">
        <div><strong>{projects.length}</strong><TextLink href={`${adminPath}/projects`}>Curated projects</TextLink></div>
        <div><strong>{categories.length}</strong><TextLink href={`${adminPath}/skills`}>Skill categories</TextLink></div>
        <div><strong>{posts.length}</strong><TextLink href={`${adminPath}/blog`}>Articles</TextLink></div>
      </div>
    </div>
  );
}
