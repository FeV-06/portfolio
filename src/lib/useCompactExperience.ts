"use client";

import { useSyncExternalStore } from "react";

const COMPACT_QUERY = "(max-width: 1023px), (max-height: 560px), (hover: none)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(COMPACT_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getSnapshot() {
  return window.matchMedia(COMPACT_QUERY).matches;
}

function getServerSnapshot(): boolean | null {
  return null;
}

export function useCompactExperience() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
