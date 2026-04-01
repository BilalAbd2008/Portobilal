"use client";
import { motion } from "framer-motion";

export default function GradientText({
  children,
  className = "",
  gradient = "linear-gradient(135deg, #00d4ff, #7c3aed, #00d4ff)",
  animationSpeed = 3,
  style = {},
}) {
  return (
    <motion.span
      className={className}
      style={{
        background: gradient,
        backgroundSize: "200% auto",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
        display: "inline-block",
        ...style,
      }}
      animate={{
        backgroundPosition: ["0% center", "200% center"],
      }}
      transition={{
        duration: animationSpeed,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      {children}
    </motion.span>
  );
}
