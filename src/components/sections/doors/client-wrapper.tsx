"use client";

import dynamic from "next/dynamic";

// ssr:false must live in a Client Component — Server Components forbid it.
export const DoorsSectionClient = dynamic(
  () => import("./index").then((m) => ({ default: m.DoorsSection })),
  { ssr: false },
);
