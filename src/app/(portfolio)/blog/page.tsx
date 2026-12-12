import Link from "next/link";
import { readJson } from "@/lib/json-db";
import { pageMetadata } from "@/lib/public-portfolio";

export const metadata = pageMetadata("/blog", "Writing", "Technical writing by Pawani Gamage.");

export default function BlogPage() {
  const posts = readJson("blog.json").posts.toSorted((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return (
    <div className="shell inner-page">
      <div className="page-heading"><h1>Writing</h1></div>
      {posts.length === 0 ? <p className="muted">No articles published yet.</p> : (
        <ul className="credential-list">
          {posts.map(post => (
            <li key={post.slug}>
              <h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
              <p>{post.excerpt}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
