import SkillsGrid from "@/components/SkillsGrid";
import { readJson } from "@/lib/json-db";
import { pageMetadata } from "@/lib/public-portfolio";

const description = "Languages, frameworks, and tools I’ve used in software development, machine learning, and research.";
export const metadata = pageMetadata("/skills", "Technical skills", description);

export default function SkillsPage() {
  return (
    <div className="shell inner-page">
      <div className="page-heading"><h1>Technical skills</h1><p>{description}</p></div>
      <SkillsGrid {...readJson("skills.json")} standalone />
    </div>
  );
}
