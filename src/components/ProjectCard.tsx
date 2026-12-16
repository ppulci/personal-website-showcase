import Link from "next/link";
import type { ReactNode } from "react";
import type { Project } from "@/content/types";
import styles from "./ProjectCard.module.css";

type Props = {
  project: Project;
  /** "h2" on the Projects page, "h3" under a section heading on Home. */
  headingLevel?: "h2" | "h3";
  /** Home shows a shorter card without the year. */
  compact?: boolean;
};

function SmartLink({ href, children }: { href: string; children: ReactNode }) {
  return href.startsWith("/") ? <Link href={href}>{children}</Link> : <a href={href}>{children}</a>;
}

export function ProjectCard({ project, headingLevel = "h2", compact = false }: Props) {
  const Heading = headingLevel;
  // Home keeps cards short: the first two links only.
  const links = compact ? project.links?.slice(0, 2) : project.links;
  return (
    <article id={project.slug} className={`card ${styles.card} ${compact ? styles.compact : ""}`}>
      <div className={`mono-label ${styles.meta}`}>
        <span>{project.category}</span>
        {!compact && <span>{project.year}</span>}
      </div>
      <Heading className={styles.title}>{project.title}</Heading>
      <p className={styles.aside}>{project.aside}</p>
      {project.category === "Work" ? (
        <p className={styles.body}>
          <strong>The problem:</strong> {project.problem} <strong>What I did:</strong>{" "}
          {project.whatIDid}
        </p>
      ) : (
        <p className={styles.body}>{project.story}</p>
      )}
      <ul className="tag-list" aria-label="Technologies">
        {project.tags.map((tag, index) => (
          <li key={`${tag}-${index}`} className="tag">
            {tag}
          </li>
        ))}
      </ul>
      {links && links.length > 0 && (
        <ul className="link-row">
          {links.map((link) => (
            <li key={link.label}>
              <SmartLink href={link.href}>{link.label}</SmartLink>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
