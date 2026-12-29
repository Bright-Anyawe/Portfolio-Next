"use client";
import { MotionConfig } from "framer-motion";

/** Drops movement, and keeps fades, for people who ask their device for less motion. */
export default function Motion({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
