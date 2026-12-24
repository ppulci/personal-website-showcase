"use client";

import { useState } from "react";
import { FilterPills } from "@/components/FilterPills";
import { ProjectCard } from "@/components/ProjectCard";
import type { Project, ProjectCategory } from "@/content/types";
import styles from "../subpage.module.css";

const FILTERS = ["All", "Work", "Personal", "Mods", "Open Source"] as const;
type Filter = (typeof FILTERS)[number];

const categoryFor: Record<Exclude<Filter, "All">, ProjectCategory> = {
  Work: "Work",
  Personal: "Personal",
  Mods: "Mod",
  "Open Source": "Open Source",
};

export function ProjectList({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const visible =
    filter === "All" ? projects : projects.filter((p) => p.category === categoryFor[filter]);

  return (
    <>
      <FilterPills label="Filter projects" options={FILTERS} value={filter} onChange={setFilter} />
      <p className="visually-hidden" aria-live="polite">
        {`Showing ${visible.length} ${visible.length === 1 ? "project" : "projects"}`}
      </p>
      {visible.length === 0 ? (
        <p className="prose">Nothing here yet.</p>
      ) : (
        <div className={styles.cardGrid}>
          {visible.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}
    </>
  );
}
