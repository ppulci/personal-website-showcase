import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import {
  log,
  pinned,
  previousRoadmap,
  previousRoadmapQuarter,
  roadmap,
  roadmapQuarter,
  roadmapUpdated,
} from "@/content/roadmap";
import type { RoadmapItem, RoadmapStatus } from "@/content/types";
import { formatDate, isoOrUndefined } from "@/lib/format";
import { LogList } from "./LogList";
import subpage from "../subpage.module.css";
import styles from "./roadmap.module.css";

export const metadata: Metadata = {
  title: "Roadmap",
  description: "[One line for search results: what's on this page.]",
};

const badgeClass: Record<RoadmapStatus, string> = {
  "In progress": styles.badgeInProgress,
  Planned: styles.badgePlanned,
  Paused: styles.badgePaused,
  Shipped: styles.badgeShipped,
};

function RoadmapTray({ items }: { items: RoadmapItem[] }) {
  return (
    <ul className={styles.tray}>
      {items.map((item, index) => (
        <li key={`${item.title}-${index}`} className={styles.item}>
          <span className={`${styles.badge} ${badgeClass[item.status]}`}>{item.status}</span>
          <span className={styles.itemTitle}>{item.title}</span>
          {item.target && <span className="mono-meta">Target: {item.target}</span>}
          {item.note && <span className={styles.itemNote}>{item.note}</span>}
          {item.link && (
            <Link href={item.link.href} className={styles.itemLink}>
              {item.link.label}
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function RoadmapPage() {
  return (
    <div className={`container ${subpage.page} ${styles.page}`}>
      <PageIntro
        label="Roadmap"
        titleStart="What I'm up to, "
        titleAccent="in order"
        intro="[A line on what lives here: roadmap first, then a dated log of releases, lessons, and life.]"
      />

      <section aria-labelledby="roadmap" className={styles.block}>
        <div className="section-head">
          <h2 id="roadmap" className="h2">
            Roadmap, {roadmapQuarter}
          </h2>
          <span className="mono-meta">
            Last updated{" "}
            <time dateTime={isoOrUndefined(roadmapUpdated)}>{formatDate(roadmapUpdated)}</time>
          </span>
        </div>
        <RoadmapTray items={roadmap} />
        <details className={styles.previous}>
          <summary className="link-strong">Previous roadmap, {previousRoadmapQuarter}</summary>
          <RoadmapTray items={previousRoadmap} />
        </details>
      </section>

      <section aria-labelledby="pinned">
        <article className={styles.pinned}>
          <span className={styles.pinnedLabel}>Pinned</span>
          <h2 id="pinned" className={styles.pinnedTitle}>
            {pinned.title}
          </h2>
          <p className="prose">{pinned.body}</p>
        </article>
      </section>

      <section aria-labelledby="log" className={styles.block}>
        <h2 id="log" className="h2">
          The log
        </h2>
        <LogList entries={log} />
      </section>
    </div>
  );
}
