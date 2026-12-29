"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

const DIM = 0.16;

/** A statement whose words light up one after another as it scrolls up the screen, and dim again on the way back. */
export default function LitText({ children, className = "" }: { children: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = children.split(" ");

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <Word key={i} progress={scrollYProgress} from={i / (words.length + 2)} to={(i + 3) / (words.length + 2)}>
          {i < words.length - 1 ? `${word} ` : word}
        </Word>
      ))}
    </p>
  );
}

function Word({ children, progress, from, to }: { children: string; progress: MotionValue<number>; from: number; to: number }) {
  const opacity = useTransform(progress, [from, to], [DIM, 1]);
  return <motion.span data-reveal className="lit-word" style={{ opacity }}>{children}</motion.span>;
}
