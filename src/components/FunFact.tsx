"use client";

import { useSyncExternalStore } from "react";
import { funFacts } from "@/content/funFacts";

// Pages are static HTML, so the pick happens in the browser: once per page load,
// and it stays put while moving between pages. Without JavaScript the first fact shows.
let picked: string | undefined;

function pickFact(): string {
  picked ??= funFacts[Math.floor(Math.random() * funFacts.length)] ?? funFacts[0];
  return picked;
}

const subscribe = () => () => {};
const firstFact = () => funFacts[0];

export function FunFact({ className }: { className?: string }) {
  const fact = useSyncExternalStore(subscribe, pickFact, firstFact);
  return <p className={className}>Fun fact: {fact}</p>;
}
