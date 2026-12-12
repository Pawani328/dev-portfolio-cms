import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { TextLink } from "@/components/PortfolioSections";
import { readJson } from "@/lib/json-db";
import { pageMetadata } from "@/lib/public-portfolio";

type Props = { params: Promise<{ slug: string }> };

async function findPost(params: Props["params"]) {
  const { slug } = await params;
  return readJson("blog.json").posts.find(post => post.slug === slug);
}

export async function generateMetadata({ params }: Props) {
  const post = await findPost(params);
  return post ? pageMetadata(`/blog/${post.slug}`, post.title, post.excerpt) : { title: "Article not found" };
}

export default async function BlogPostPage({ params }: Props) {
  const post = await findPost(params);
  if (!post) notFound();

  return (
    <article className="shell inner-page">
      <TextLink href="/blog">All articles</TextLink>
      <header className="page-heading detail-heading inner-section">
        <time dateTime={post.publishedAt} className="eyebrow">{post.publishedAt}</time>
        <h1>{post.title}</h1>
        <p>{post.excerpt}</p>
      </header>
      <div className="prose-custom"><ReactMarkdown>{post.content}</ReactMarkdown></div>
    </article>
  );
}
