"use client";

import { motion } from "motion/react";

interface SplitRevealProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  delay?: number;
  immediate?: boolean;
}

export function SplitReveal({
  text,
  className = "",
  as: Tag = "h2",
  delay = 0,
  immediate = false,
}: SplitRevealProps) {
  const words = text.split(" ");

  return (
    <Tag className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom"
        >
          <motion.span
            initial={{ y: "100%", opacity: 0 }}
            {...(immediate
              ? { animate: { y: "0%", opacity: 1 } }
              : {
                  whileInView: { y: "0%", opacity: 1 },
                  viewport: { once: true, amount: "some" },
                })}
            transition={{
              duration: 0.55,
              delay: delay + idx * 0.035,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="inline-block"
          >
            {word}
            {idx < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
