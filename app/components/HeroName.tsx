"use client";
import { motion } from "framer-motion";

/** The name rises letter by letter on load. Screen readers get it as one phrase. */
export default function HeroName({ lines }: { lines: string[] }) {
  let index = 0;
  return (
    <h1 className="display text-[clamp(4rem,19.5vw,8.5rem)] leading-[0.88] lg:text-[clamp(6rem,12vw,12.5rem)]">
      <span className="sr-only">{lines.join(" ")}</span>
      {lines.map((line) => (
        <span key={line} aria-hidden className="block overflow-hidden pb-[0.16em] -mb-[0.16em]">
          {line.split("").map((letter) => {
            const delay = 0.03 * index++;
            return (
              <motion.span
                key={`${line}-${delay}`}
                data-reveal
                className="inline-block"
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay }}
              >
                {letter}
              </motion.span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}
