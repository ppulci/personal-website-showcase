"use client";

import { useState } from "react";
import { FilterPills } from "@/components/FilterPills";
import type { LogEntry, LogTag } from "@/content/types";
import { formatDate, isoOrUndefined } from "@/lib/format";
import styles from "./roadmap.module.css";

const TAGS: LogTag[] = ["Project", "Learning", "Work", "Life", "Looking back"];
type Filter = "All" | LogTag;

export function LogList({ entries }: { entries: LogEntry[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  // Only offer tags that have posts, so no filter leads to an empty list.
  const filters: Filter[] = ["All", ...TAGS.filter((tag) => entries.some((entry) => entry.tag === tag))];
  const visible = filter === "All" ? entries : entries.filter((entry) => entry.tag === filter);

  return (
    <>
      <FilterPills label="Filter the log" options={filters} value={filter} onChange={setFilter} />
      <p className="visually-hidden" aria-live="polite">
        {`Showing ${visible.length} ${visible.length === 1 ? "post" : "posts"}`}
      </p>
      <ol className={styles.log}>
        {visible.map((entry, index) => (
          <li key={`${entry.title}-${index}`}>
            <article className={styles.entry}>
              <div className={styles.entryMeta}>
                <time className={styles.entryDate} dateTime={isoOrUndefined(entry.date)}>
                  {formatDate(entry.date)}
                </time>
                <span className={styles.entryTag}>{entry.tag}</span>
              </div>
              <div className={styles.entryBody}>
                <h3 className={styles.entryTitle}>{entry.title}</h3>
                {entry.written && (
                  <p className={styles.entryWritten}>
                    Written {formatDate(entry.written)}, about {formatDate(entry.date)}
                  </p>
                )}
                <p>{entry.body}</p>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </>
  );
}
