"use client";

import { useEffect, useState } from "react";
import type { BlogPost } from "@/lib/portfolio";
import { loadContent, saveContent } from "@/lib/admin-content";

export default function BlogEditor({ readOnly }: { readOnly: boolean }) {
  const [posts, setPosts] = useState<BlogPost[] | null>(null);
  const [draft, setDraft] = useState<BlogPost | null>(null);
  const [originalSlug, setOriginalSlug] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    loadContent("blog.json", controller.signal)
      .then(content => setPosts(content.posts))
      .catch(error => { if (!controller.signal.aborted) setError(error.message); });
    return () => controller.abort();
  }, []);

  async function save(nextPosts: BlogPost[]) {
    setSaving(true);
    setError("");
    setMessage("");
    try {
      await saveContent("blog.json", { posts: nextPosts });
      setPosts(nextPosts);
      setDraft(null);
      setMessage("Writing saved.");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Could not save writing.");
    } finally {
      setSaving(false);
    }
  }

  function addPost() {
    setOriginalSlug(null);
    setDraft({ title: "", slug: "", excerpt: "", content: "", tags: [], publishedAt: new Date().toISOString().slice(0, 10) });
  }

  function saveDraft(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!posts || !draft) return;
    const slug = draft.slug || draft.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const remaining = posts.filter(post => post.slug !== originalSlug);
    if (!slug || remaining.some(post => post.slug === slug)) {
      setError("Enter a unique URL slug using lowercase letters, numbers, and hyphens.");
      return;
    }
    const tags = String(new FormData(event.currentTarget).get("tags") || "")
      .split(",").map(tag => tag.trim()).filter(Boolean);
    void save([{ ...draft, slug, tags }, ...remaining]);
  }

  return (
    <div className="cms-page">
      <h1>Writing</h1>
      {error && <p className="cms-error" role="alert">{error}</p>}
      {message && <p role="status">{message}</p>}
      {!posts && !error && <p role="status">Loading writing…</p>}
      {posts && !readOnly && <button type="button" className="button button-outline" onClick={addPost} disabled={saving}>New article</button>}
      {draft && (
        <form key={originalSlug || "new"} className="cms-form cms-editor" onSubmit={saveDraft}>
          <label>Title <input value={draft.title} onChange={event => setDraft({ ...draft, title: event.target.value })} required /></label>
          <label>URL slug <input value={draft.slug} onChange={event => setDraft({ ...draft, slug: event.target.value })} pattern="[a-z0-9]+(?:-[a-z0-9]+)*" placeholder="Generated from the title for new articles" /></label>
          <label>Excerpt <input value={draft.excerpt} onChange={event => setDraft({ ...draft, excerpt: event.target.value })} required /></label>
          <label>Tags (comma-separated) <input name="tags" defaultValue={draft.tags.join(", ")} /></label>
          <label>Publication date <input type="date" value={draft.publishedAt} onChange={event => setDraft({ ...draft, publishedAt: event.target.value })} required /></label>
          <label>Content (Markdown) <textarea className="cms-json" value={draft.content} onChange={event => setDraft({ ...draft, content: event.target.value })} rows={12} required /></label>
          <div className="cms-actions">
            <button className="button button-primary" disabled={saving}>{saving ? "Saving…" : "Save article"}</button>
            <button type="button" className="button button-outline" onClick={() => setDraft(null)} disabled={saving}>Cancel</button>
          </div>
        </form>
      )}
      {posts && (
        <ul className="cms-posts">
          {posts.map(post => (
            <li key={post.slug}>
              <div><strong>{post.title}</strong><p className="muted">{post.publishedAt}</p></div>
              {!readOnly && <div className="cms-actions">
                <button disabled={saving} type="button" className="button button-outline" onClick={() => { setOriginalSlug(post.slug); setDraft(post); }}>Edit</button>
                <button disabled={saving} type="button" className="button button-outline" onClick={() => {
                  if (window.confirm(`Delete “${post.title}”?`)) void save(posts.filter(item => item.slug !== post.slug));
                }}>Delete</button>
              </div>}
            </li>
          ))}
        </ul>
      )}
      {posts?.length === 0 && !draft && <p className="muted">No published articles.</p>}
    </div>
  );
}
