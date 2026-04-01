"use client";
import { HiOfficeBuilding, HiLocationMarker, HiCalendar, HiStar } from "react-icons/hi";
import SectionTitle from "@/components/SectionTitle/SectionTitle";
import FadeContent from "@/components/reactbits/FadeContent";
import AnimatedContent, { AnimatedItem } from "@/components/reactbits/AnimatedContent";
import { organizations, achievements } from "@/data/experience";
import styles from "./Experience.module.css";

export default function Experience() {
  return (
    <section id="experience" className={styles.experience}>
      <div className={styles.container}>
        <SectionTitle
          label="My Journey"
          title="Experience & Achievements"
          subtitle="My organizational journey and leadership milestones that shaped my professional growth."
        />

        {/* Organizations */}
        <FadeContent direction="up" delay={0.1}>
          <h3 className={styles.subHeading}>
            <HiOfficeBuilding className={styles.subIcon} />
            Organizations
          </h3>
        </FadeContent>

        <AnimatedContent className={styles.orgGrid} staggerChildren={0.12}>
          {organizations.map((org, i) => (
            <AnimatedItem key={org.id} direction={i % 2 === 0 ? "left" : "right"}>
              <div className={styles.orgCard}>
                <div className={styles.orgHeader}>
                  <div className={styles.orgNumber}>{String(i + 1).padStart(2, "0")}</div>
                  <div>
                    <h4 className={styles.orgRole}>{org.role}</h4>
                    <p className={styles.orgName}>{org.organization}</p>
                  </div>
                </div>
                <div className={styles.orgMeta}>
                  <span className={styles.metaItem}>
                    <HiLocationMarker />
                    {org.location}
                  </span>
                  <span className={styles.metaItem}>
                    <HiCalendar />
                    {org.period}
                  </span>
                </div>
                <p className={styles.orgDesc}>{org.description}</p>
              </div>
            </AnimatedItem>
          ))}
        </AnimatedContent>

        {/* Achievements */}
        <FadeContent direction="up" delay={0.1} className={styles.achievementsSection}>
          <h3 className={styles.subHeading}>
            <HiStar className={styles.subIcon} />
            Leadership & Events
          </h3>
        </FadeContent>

        <AnimatedContent className={styles.achieveGrid} staggerChildren={0.12}>
          {achievements.map((ach) => (
            <AnimatedItem key={ach.id} direction="up">
              <div className={styles.achieveCard}>
                <div className={styles.achieveIcon}>🏆</div>
                <div className={styles.achieveContent}>
                  <h4 className={styles.achieveTitle}>{ach.title}</h4>
                  <p className={styles.achieveEvent}>{ach.event}</p>
                  <div className={styles.achieveMeta}>
                    <span>
                      <HiLocationMarker />
                      {ach.location}
                    </span>
                    <span>
                      <HiCalendar />
                      {ach.year}
                    </span>
                  </div>
                  <p className={styles.achieveDesc}>{ach.description}</p>
                </div>
              </div>
            </AnimatedItem>
          ))}
        </AnimatedContent>
      </div>
    </section>
  );
}
