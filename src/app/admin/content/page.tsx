import AdminJsonEditor from "@/components/AdminJsonEditor";
import { isReadOnlyContent } from "@/lib/json-db";

const files = [
  { file: "site.json", label: "Site information" },
  { file: "about.json", label: "About" },
  { file: "experience.json", label: "Experience" },
  { file: "education.json", label: "Education and credentials" },
] as const;

export default function AdminContent() {
  const readOnly = isReadOnlyContent();
  return (
    <div className="cms-page">
      <h1>Content</h1>
      {files.map(({ file, label }, index) => (
        <details key={file} open={index === 0} className="cms-editor-section">
          <summary>{label}</summary>
          <AdminJsonEditor file={file} label={label} readOnly={readOnly} />
        </details>
      ))}
    </div>
  );
}
