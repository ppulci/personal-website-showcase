import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { counters, timeline, timelineUpdated, upNext } from "@/content/timeline";
import type { TimelineEntry } from "@/content/types";
import { formatDate, isoOrUndefined } from "@/lib/format";
import subpage from "../subpage.module.css";
import styles from "./timeline.module.css";

export const metadata: Metadata = {
  title: "Timeline",
  description: "How Peter Pulcini got here: projects and jobs, newest first.",
};

const monthName = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });

/** Entries grouped by year, in the order they're listed. */
function byYear(entries: TimelineEntry[]) {
  const years = new Map<string, TimelineEntry[]>();
  for (const entry of entries) {
    const year = entry.date.slice(0, 4);
    years.set(year, [...(years.get(year) ?? []), entry]);
  }
  return [...years];
}

export default function TimelinePage() {
  return (
    <div className={`container ${subpage.page} ${styles.page}`}>
      <PageIntro
        label="Timeline"
        titleStart="What I'm up to, "
        titleAccent="in order"
        intro="What's next, how I got here, and what I'm partway through."
      />

      <section aria-labelledby="up-next" className={styles.block}>
        <div className="section-head">
          <h2 id="up-next" className="h2">
            Up next
          </h2>
          <span className="mono-meta">
            Last updated{" "}
            <time dateTime={isoOrUndefined(timelineUpdated)}>{formatDate(timelineUpdated)}</time>
          </span>
        </div>
        <ul className={styles.tray}>
          {upNext.map((item) => (
            <li key={item} className={styles.next}>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="so-far" className={styles.block}>
        <h2 id="so-far" className="h2">
          So far
        </h2>
        <div>
          {byYear(timeline).map(([year, entries]) => (
            <div key={year} className={styles.year}>
              <h3 className={styles.yearLabel}>{year}</h3>
              <ol className={styles.entries}>
                {entries.map((entry) => (
                  <li key={entry.title} className={styles.entry}>
                    <p className={styles.meta}>
                      <span className="tag">{entry.tag}</span>
                      {entry.date.length > 4 && (
                        <time dateTime={entry.date}>
                          {monthName.format(new Date(`${entry.date}-01T00:00:00Z`))}
                        </time>
                      )}
                    </p>
                    <h4 className={styles.title}>
                      {entry.href ? <Link href={entry.href}>{entry.title}</Link> : entry.title}
                    </h4>
                    <p>{entry.line}</p>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      {counters.length > 1 && (
        <section aria-labelledby="counters" className={styles.block}>
          <h2 id="counters" className="h2">
            Still going
          </h2>
          <ul className={styles.counters}>
            {counters.map(({ label, value, detail }) => (
              <li key={label} className={styles.counter}>
                <span className="mono-label">{label}</span>
                <span className={styles.value}>{value}</span>
                <span className={styles.detail}>{detail}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
