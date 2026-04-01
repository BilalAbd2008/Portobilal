"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function AnimatedContent({
  children,
  className = "",
  delay = 0,
  staggerChildren = 0.1,
  once = true,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren,
            delayChildren: delay,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedItem({
  children,
  className = "",
  direction = "up",
  distance = 20,
}) {
  const directionMap = {
    up: { y: distance },
    down: { y: -distance },
    left: { x: distance },
    right: { x: -distance },
  };

  return (
    <motion.div
      className={className}
      variants={{
        hidden: {
          opacity: 0,
          ...directionMap[direction],
          filter: "blur(4px)",
        },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          filter: "blur(0px)",
          transition: {
            type: "spring",
            damping: 20,
            stiffness: 100,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
