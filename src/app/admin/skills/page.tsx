import { isReadOnlyContent } from "@/lib/json-db";
import SkillsEditor from "./SkillsEditor";

export default function AdminSkills() {
  return <SkillsEditor readOnly={isReadOnlyContent()} />;
}
