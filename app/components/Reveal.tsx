"use client";
import { motion } from "framer-motion";

const ease = [0.23, 1, 0.32, 1] as const;

/** Rises into place once, as it enters the screen. `order` staggers neighbours. */
export default function Reveal({
  children,
  order = 0,
  className,
}: {
  children: React.ReactNode;
  order?: number;
  className?: string;
}) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.6, ease, delay: order * 0.08 }}
    >
      {children}
    </motion.div>
  );
}
