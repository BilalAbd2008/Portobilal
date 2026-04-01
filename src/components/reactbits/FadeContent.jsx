"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function FadeContent({
  children,
  className = "",
  delay = 0,
  duration = 0.6,
  direction = "up", // "up" | "down" | "left" | "right" | "none"
  distance = 30,
  once = true,
  blur = false,
  scale = false,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, margin: "-80px" });

  const directionMap = {
    up: { y: distance },
    down: { y: -distance },
    left: { x: distance },
    right: { x: -distance },
    none: {},
  };

  const initial = {
    opacity: 0,
    ...directionMap[direction],
    ...(blur ? { filter: "blur(6px)" } : {}),
    ...(scale ? { scale: 0.95 } : {}),
  };

  const animate = isInView
    ? {
        opacity: 1,
        x: 0,
        y: 0,
        filter: "blur(0px)",
        scale: 1,
        transition: {
          duration,
          delay,
          ease: [0.25, 0.46, 0.45, 0.94],
        },
      }
    : initial;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={initial}
      animate={animate}
    >
      {children}
    </motion.div>
  );
}
