import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { projects } from "@/content/projects";
import { ProjectList } from "./ProjectList";
import styles from "../subpage.module.css";

export const metadata: Metadata = {
  title: "Projects",
  description: "[One line for search results: what's on this page.]",
};

export default function ProjectsPage() {
  return (
    <div className={`container ${styles.page}`}>
      <PageIntro
        label="Projects"
        titleStart="Everything I've "
        titleAccent="actually"
        titleEnd=" built"
        intro="[A line on how this page works: the full history, newest first, with the messy parts left in.]"
      />
      <ProjectList projects={projects} />
    </div>
  );
}
