import type { ContentFiles } from "./portfolio";

async function parseResponse<T>(response: Response): Promise<T> {
  const body = await response.json();
  if (!response.ok) throw new Error(body.error || "The content request failed.");
  return body as T;
}

export async function loadContent<File extends keyof ContentFiles>(file: File, signal?: AbortSignal) {
  const response = await fetch(`/api/data/${file}`, { cache: "no-store", signal });
  return parseResponse<ContentFiles[File]>(response);
}

export async function saveContent(file: keyof ContentFiles, content: unknown) {
  const response = await fetch(`/api/data/${file}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(content),
  });
  return parseResponse<{ success: true }>(response);
}
