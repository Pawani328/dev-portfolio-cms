"use client";

import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { projectFilters, type ProjectFilter } from "@/lib/portfolio";

interface FilterItem {
  slug: string;
  filters: ProjectFilter[];
  card: ReactNode;
}

export default function ProjectsClient({ items }: { items: FilterItem[] }) {
  const [filter, setFilter] = useState<ProjectFilter | "all">("all");
  const reduceMotion = useReducedMotion();
  const visible = items.filter(item => filter === "all" || item.filters.includes(filter));
  const filters = [["all", "All"], ...Object.entries(projectFilters)] as [ProjectFilter | "all", string][];

  return (
    <>
      <div className="filters" role="group" aria-label="Filter by project category">
        {filters.map(([value, label]) => (
          <button type="button" key={value} onClick={() => setFilter(value)} aria-pressed={filter === value}>{label}</button>
        ))}
      </div>
      <p className="sr-only" role="status">{visible.length} {visible.length === 1 ? "project" : "projects"} shown</p>
      <motion.div
        className="projects-grid"
        key={filter}
        initial={reduceMotion || filter === "all" ? false : { opacity: 0.7 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.18 }}
      >
        {visible.map(item => <div className="project-grid-item" key={item.slug}>{item.card}</div>)}
      </motion.div>
      {visible.length === 0 && <p className="muted">No projects in this category.</p>}
    </>
  );
}
