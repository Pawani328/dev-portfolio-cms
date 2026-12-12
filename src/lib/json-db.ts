import { existsSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { randomUUID } from "node:crypto";
import path from "node:path";
import type { ContentFiles } from "./portfolio";

const contentFiles = new Set<string>([
  "site.json",
  "about.json",
  "skills.json",
  "experience.json",
  "education.json",
  "projects.json",
  "blog.json",
]);

export function isContentFile(fileName: string): fileName is keyof ContentFiles {
  return contentFiles.has(fileName);
}

export function isReadOnlyContent() {
  return process.env.VERCEL === "1";
}

export function readJson<File extends keyof ContentFiles>(fileName: File): ContentFiles[File] {
  const filePath = path.join(process.cwd(), "data", fileName);
  return JSON.parse(readFileSync(filePath, "utf-8")) as ContentFiles[File];
}

export function writeJson(fileName: keyof ContentFiles, data: unknown) {
  const filePath = path.join(process.cwd(), "data", fileName);
  const temporary = `${filePath}.${randomUUID()}.tmp`;
  try {
    writeFileSync(temporary, JSON.stringify(data, null, 2) + "\n", { encoding: "utf-8", flag: "wx" });
    renameSync(temporary, filePath);
  } finally {
    rmSync(temporary, { force: true });
  }
}

export function publicFile(value?: string) {
  if (!value || !/^\/(?:[a-z0-9_-]+\/)*[a-z0-9_.-]+\.[a-z0-9]+$/i.test(value)) return undefined;
  return existsSync(path.join(process.cwd(), "public", value.slice(1))) ? value : undefined;
}
