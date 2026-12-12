"use client";

import { useEffect, useState } from "react";
import { loadContent, saveContent } from "@/lib/admin-content";
import type { SkillsData } from "@/lib/portfolio";

export default function SkillsEditor({ readOnly }: { readOnly: boolean }) {
  const [data, setData] = useState<SkillsData | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    loadContent("skills.json", controller.signal)
      .then(setData)
      .catch(error => { if (!controller.signal.aborted) setError(error.message); });
    return () => controller.abort();
  }, []);

  function updateCategory(index: number, category: SkillsData["categories"][number]) {
    setData(previous => previous && {
      categories: previous.categories.map((item, position) => position === index ? category : item),
    });
    setMessage("");
  }

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");
    try {
      await saveContent("skills.json", data);
      setMessage("Skills saved.");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Could not save skills.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="cms-page">
      <h1>Technical skills</h1>
      {error && <p className="cms-error" role="alert">{error}</p>}
      {message && <p role="status">{message}</p>}
      {!data && !error && <p role="status">Loading skills…</p>}
      {data && (
        <form onSubmit={save} className="cms-form">
          <fieldset disabled={readOnly || saving} className="cms-form">
            {data.categories.map((category, index) => (
              <fieldset key={index} className="cms-skill-group">
                <legend>Category {index + 1}</legend>
                <label>Category name
                  <input value={category.name} onChange={event => updateCategory(index, { ...category, name: event.target.value })} required />
                </label>
                <label>Context (optional)
                  <input value={category.note ?? ""} onChange={event => updateCategory(index, { ...category, note: event.target.value })} />
                </label>
                {category.skills.map((skill, position) => (
                  <div className="cms-skill-row" key={position}>
                    <label>Skill
                      <input value={skill.name} onChange={event => updateCategory(index, {
                        ...category,
                        skills: category.skills.map((item, i) => i === position ? { ...item, name: event.target.value } : item),
                      })} required />
                    </label>
                    <label>Icon key (optional)
                      <input value={skill.icon ?? ""} onChange={event => updateCategory(index, {
                        ...category,
                        skills: category.skills.map((item, i) => i === position ? { ...item, icon: event.target.value } : item),
                      })} />
                    </label>
                    <button type="button" className="button button-outline" aria-label={`Remove ${skill.name || "skill"}`} onClick={() => updateCategory(index, { ...category, skills: category.skills.filter((_, i) => i !== position) })}>Remove</button>
                  </div>
                ))}
                <div className="cms-actions">
                  <button type="button" className="button button-outline" onClick={() => updateCategory(index, { ...category, skills: [...category.skills, { name: "" }] })}>Add skill</button>
                  <button type="button" className="button button-outline" onClick={() => setData({ categories: data.categories.filter((_, i) => i !== index) })}>Remove category</button>
                </div>
              </fieldset>
            ))}
            {!readOnly && <div className="cms-actions">
              <button type="button" className="button button-outline" onClick={() => setData({ categories: [...data.categories, { name: "", skills: [] }] })}>Add category</button>
              <button className="button button-primary">{saving ? "Saving…" : "Save skills"}</button>
            </div>}
          </fieldset>
        </form>
      )}
    </div>
  );
}
