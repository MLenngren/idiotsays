"use client";

import { useMemo } from "react";

export default function CurrentYear() {
  const year = useMemo(() => new Date().getFullYear(), []);
  return <>{year}</>;
}
