"use client";

import { useSyncExternalStore } from "react";

// The page is built once and served as static HTML, so a year computed on the
// server would freeze at the build year. This shows the visitor's current
// year (the build year only until the page's script runs).
const BUILD_YEAR = new Date().getFullYear();
const subscribe = () => () => {};

export function CurrentYear() {
  return <>{useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => BUILD_YEAR)}</>;
}
