"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HiDownload, HiArrowRight } from "react-icons/hi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import SplitText from "@/components/reactbits/SplitText";
import BlurText from "@/components/reactbits/BlurText";
import GradientText from "@/components/reactbits/GradientText";
import styles from "./Hero.module.css";

const roles = [
  "Software Engineer",
  "Data Analyst",
  "System Analyst",
  "Backend Developer",
  "AI Engineer",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className={styles.hero}>
      {/* Background decorations */}
      <div className={styles.bgGlow1} />
      <div className={styles.bgGlow2} />
      <div className={styles.gridOverlay} />

      <div className={styles.container}>
        {/* Left Content */}
        <div className={styles.content}>
          {/* Badge */}
          <motion.div
            className={styles.badge}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className={styles.badgeDot} />
            Available for work
          </motion.div>

          {/* Name */}
          <h1 className={styles.name}>
            <BlurText text="Hi, I'm" delay={0.3} className={styles.greeting} />
            <br />
            <SplitText
              text="Muhammad Bilal"
              delay={0.5}
              staggerDelay={0.04}
              className={styles.firstName}
            />
            <br />
            <GradientText className={styles.lastName}>
              Abdurrohman
            </GradientText>
          </h1>

          {/* Rotating role */}
          <div className={styles.roleWrapper}>
            <span className={styles.roleLabel}>I&apos;m a </span>
            <div className={styles.roleAnimated}>
              <motion.span
                key={roleIndex}
                className={styles.role}
                initial={{ y: 20, opacity: 0, filter: "blur(4px)" }}
                animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                exit={{ y: -20, opacity: 0, filter: "blur(4px)" }}
                transition={{ duration: 0.4 }}
              >
                {roles[roleIndex]}
              </motion.span>
            </div>
          </div>

          {/* Description */}
          <motion.p
            className={styles.description}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            A Software Engineering Technology student at IPB University with a
            strong focus on backend development, data analysis, and AI
            engineering. Passionate about building efficient systems and
            data-driven solutions.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className={styles.buttons}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            <a href="#contact" className={styles.btnPrimary} onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}>
              Contact Me
              <HiArrowRight />
            </a>
            <a href="#projects" className={styles.btnSecondary} onClick={(e) => { e.preventDefault(); document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" }); }}>
              <HiDownload />
              View Projects
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            className={styles.socials}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            <a href="https://github.com/BilalAbd2008" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="GitHub">
              <FaGithub size={20} />
            </a>
            <a href="https://www.linkedin.com/in/bilalabd" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="LinkedIn">
              <FaLinkedin size={20} />
            </a>
          </motion.div>
        </div>

        {/* Right - Photo */}
        <motion.div
          className={styles.photoWrapper}
          initial={{ opacity: 0, scale: 0.9, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className={styles.photoFrame}>
            <div className={styles.photoGlow} />
            <div className={styles.photoInner}>
              <img
                src="/images/formal.jpeg"
                alt="Muhammad Bilal Abdurrohman"
                className={styles.photo}
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.parentElement.innerHTML =
                    '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:6rem;background:linear-gradient(135deg,#12121a,#1a1a2e);">👨‍💻</div>';
                }}
              />
            </div>
            {/* Floating decorations */}
            <div className={`${styles.floatingDot} ${styles.dot1}`} />
            <div className={`${styles.floatingDot} ${styles.dot2}`} />
            <div className={`${styles.floatingDot} ${styles.dot3}`} />
            <div className={styles.orbitRing} />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className={styles.scrollIndicator}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className={styles.scrollText}>Scroll Down</span>
        <div className={styles.scrollMouse}>
          <div className={styles.scrollDot} />
        </div>
      </motion.div>
    </section>
  );
}
