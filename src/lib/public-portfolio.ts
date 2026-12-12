import type { Metadata } from "next";
import { externalUrl } from "./portfolio";
import { publicFile, readJson } from "./json-db";

export function getSite() {
  const site = readJson("site.json");

  return {
    ...site,
    github: externalUrl(site.github, "github.com"),
    linkedin: externalUrl(site.linkedin),
    portraitPath: publicFile(site.portraitPath) ?? publicFile("/profile.jpg") ?? publicFile("/profile.png"),
    resumePath: publicFile(site.resumePath) ?? externalUrl(site.resumePath) ?? publicFile("/resume.pdf"),
  };
}

export function getProjects() {
  return readJson("projects.json").projects.toSorted((a, b) => a.order - b.order);
}

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  image?: { url: string; alt: string },
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | Pawani Gamage`, description, url: path, ...(image && { images: [image] }) },
  };
}
