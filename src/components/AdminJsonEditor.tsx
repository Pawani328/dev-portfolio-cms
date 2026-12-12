"use client";

import { useEffect, useState } from "react";
import { loadContent, saveContent } from "@/lib/admin-content";
import type { ContentFiles } from "@/lib/portfolio";

export default function AdminJsonEditor({
  file, label, readOnly,
}: {
  file: keyof ContentFiles;
  label: string;
  readOnly: boolean;
}) {
  const [text, setText] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    loadContent(file, controller.signal)
      .then(content => setText(JSON.stringify(content, null, 2)))
      .catch(error => { if (!controller.signal.aborted) setError(error.message); });
    return () => controller.abort();
  }, [file]);

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (text === null) return;
    setMessage("");
    setError("");
    setSaving(true);
    try {
      const data: unknown = JSON.parse(text);
      await saveContent(file, data);
      setText(JSON.stringify(data, null, 2));
      setMessage("Saved.");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Could not save content.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="cms-form cms-editor" onSubmit={save}>
      {text !== null && (
        <>
          <label htmlFor={file}>{label} <span className="muted">· {file}</span></label>
          <textarea id={file} value={text} onChange={event => setText(event.target.value)} readOnly={readOnly || saving} rows={19} spellCheck={false} className="cms-json" />
          {!readOnly && <button className="button button-primary" disabled={saving}>{saving ? "Saving…" : "Save changes"}</button>}
        </>
      )}
      {text === null && !error && <p role="status">Loading content…</p>}
      {message && <p role="status">{message}</p>}
      {error && <p className="cms-error" role="alert">{error}</p>}
    </form>
  );
}
