import AdminJsonEditor from "@/components/AdminJsonEditor";
import { isReadOnlyContent } from "@/lib/json-db";

export default function AdminProjects() {
  return (
    <div className="cms-page">
      <h1>Projects</h1>
      <p className="muted">Use the order field to arrange projects. The first three projects marked as featured appear on the homepage.</p>
      <AdminJsonEditor file="projects.json" label="Curated projects" readOnly={isReadOnlyContent()} />
    </div>
  );
}
