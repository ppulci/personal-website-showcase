import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import {
  pinned,
  previousRoadmap,
  previousRoadmapQuarter,
  roadmap,
  roadmapQuarter,
  roadmapUpdated,
} from "@/content/roadmap";
import type { RoadmapGroup, RoadmapStatus } from "@/content/types";
import { formatDate, isoOrUndefined } from "@/lib/format";
import subpage from "../subpage.module.css";
import styles from "./roadmap.module.css";

export const metadata: Metadata = {
  title: "Roadmap",
  description: "[Draft: What Peter Pulcini is building, reading and practicing this quarter, with progress on each goal.]",
};

const badgeClass: Record<RoadmapStatus, string> = {
  "In progress": styles.badgeInProgress,
  Planned: styles.badgePlanned,
  Paused: styles.badgePaused,
  Shipped: styles.badgeShipped,
  Done: styles.badgeShipped,
};

function RoadmapTray({ groups }: { groups: RoadmapGroup[] }) {
  return (
    <div className={styles.tray}>
      {groups.map(({ area, items }) => (
        <div key={area} className={styles.group}>
          <h3 className={styles.area}>{area}</h3>
          <ul className={styles.items}>
            {items.map((item) => (
              <li key={item.title} className={styles.item}>
                <span className={`${styles.badge} ${badgeClass[item.status]}`}>{item.status}</span>
                <span className={styles.itemTitle}>{item.title}</span>
                {item.progress && <span className="mono-meta">{item.progress}</span>}
                {item.note && <span className={styles.itemNote}>{item.note}</span>}
                {item.link && (
                  <Link href={item.link.href} className={styles.itemLink}>
                    {item.link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function RoadmapPage() {
  return (
    <div className={`container ${subpage.page} ${styles.page}`}>
      <PageIntro
        label="Roadmap"
        titleStart="What I'm up to, "
        titleAccent="in order"
        intro="[Draft: What I'm building, reading and practicing this quarter, and how far along I am.]"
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
        <RoadmapTray groups={roadmap} />
        <details className={styles.previous}>
          <summary className="link-strong">Previous roadmap, {previousRoadmapQuarter}</summary>
          <RoadmapTray groups={previousRoadmap} />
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
    </div>
  );
}
