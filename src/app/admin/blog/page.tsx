import { isReadOnlyContent } from "@/lib/json-db";
import BlogEditor from "./BlogEditor";

export default function AdminBlog() {
  return <BlogEditor readOnly={isReadOnlyContent()} />;
}
