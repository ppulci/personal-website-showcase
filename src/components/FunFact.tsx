"use client";

import { useSyncExternalStore } from "react";
import { funFacts } from "@/content/funFacts";
import type { FunFact as Fact } from "@/content/types";
import styles from "./SiteFooter.module.css";

// Pages are static HTML, so the pick happens in the browser: once per page load,
// and it stays put while moving between pages. Without JavaScript the first fact shows.
let picked: Fact | undefined;

function pickFact(): Fact {
  picked ??= funFacts[Math.floor(Math.random() * funFacts.length)] ?? funFacts[0];
  return picked;
}

const subscribe = () => () => {};
const firstFact = () => funFacts[0];

export function FunFact() {
  const fact = useSyncExternalStore(subscribe, pickFact, firstFact);
  return (
    <p className={styles.fact}>
      fun fact: {fact.text}{" "}
      <a href={fact.href} className={styles.proof}>
        prove it.<span className="visually-hidden"> (source: {fact.source})</span>
      </a>
    </p>
  );
}
