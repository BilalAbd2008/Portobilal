"use client";
import GradientText from "@/components/reactbits/GradientText";
import FadeContent from "@/components/reactbits/FadeContent";
import styles from "./SectionTitle.module.css";

export default function SectionTitle({ label, title, subtitle }) {
  return (
    <FadeContent className={styles.wrapper} direction="up" duration={0.5}>
      {label && (
        <span className={styles.label}>
          <span className={styles.labelDot} />
          {label}
        </span>
      )}
      <h2 className={styles.title}>
        <GradientText>{title}</GradientText>
      </h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </FadeContent>
  );
}
