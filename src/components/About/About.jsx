"use client";
import {
  SiJavascript, SiPython, SiPostgresql, SiHtml5, SiCss,
  SiReact, SiNextdotjs, SiNodedotjs, SiExpress, SiFlask,
  SiGit, SiGithub, SiDocker, SiFigma, SiPostman,
  SiTensorflow, SiOpencv, SiPandas, SiMysql,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import SectionTitle from "@/components/SectionTitle/SectionTitle";
import FadeContent from "@/components/reactbits/FadeContent";
import AnimatedContent, { AnimatedItem } from "@/components/reactbits/AnimatedContent";
import { education } from "@/data/education";
import { skillCategories } from "@/data/skills";
import styles from "./About.module.css";

const iconMap = {
  SiJavascript, SiPython, SiPostgresql, SiHtml5, SiCss,
  SiReact, SiNextdotjs, SiNodedotjs, SiExpress, SiFlask,
  SiGit, SiGithub, VscVscode, SiDocker, SiFigma, SiPostman,
  SiTensorflow, SiOpencv, SiPandas, SiMysql,
};

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <SectionTitle
          label="About Me"
          title="Education & Skills"
          subtitle="My academic journey and the tools I work with every day."
        />

        {/* Education Timeline */}
        <FadeContent className={styles.education} direction="up" delay={0.1}>
          <h3 className={styles.subHeading}>🎓 Education Path</h3>
          <div className={styles.timeline}>
            {education.map((edu, i) => (
              <FadeContent
                key={edu.id}
                className={styles.timelineItem}
                direction={i % 2 === 0 ? "left" : "right"}
                delay={0.2 + i * 0.15}
              >
                <div className={styles.timelineDot}>
                  <span className={styles.timelineEmoji}>{edu.logo}</span>
                </div>
                <div className={styles.timelineCard}>
                  <span className={styles.period}>{edu.period}</span>
                  <h4 className={styles.institution}>{edu.institution}</h4>
                  <p className={styles.degree}>{edu.degree}</p>
                  <p className={styles.faculty}>{edu.faculty} — {edu.location}</p>
                  <div className={styles.gpa}>
                    <span className={styles.gpaLabel}>GPA</span>
                    <span className={styles.gpaValue}>{edu.gpa}</span>
                  </div>
                </div>
              </FadeContent>
            ))}
          </div>
        </FadeContent>

        {/* Skills */}
        <div className={styles.skills}>
          <FadeContent direction="up" delay={0.1}>
            <h3 className={styles.subHeading}>⚡ Tools & Skills</h3>
          </FadeContent>

          {skillCategories.map((cat, catIndex) => (
            <div key={cat.category} className={styles.skillCategory}>
              <FadeContent direction="up" delay={0.1 + catIndex * 0.05}>
                <h4 className={styles.categoryTitle}>{cat.category}</h4>
              </FadeContent>
              <AnimatedContent
                className={styles.skillGrid}
                staggerChildren={0.06}
                delay={0.15 + catIndex * 0.05}
              >
                {cat.skills.map((skill) => {
                  const IconComp = iconMap[skill.icon];
                  return (
                    <AnimatedItem key={skill.name} direction="up">
                      <div className={styles.skillCard}>
                        {IconComp && <IconComp className={styles.skillIcon} />}
                        <span className={styles.skillName}>{skill.name}</span>
                      </div>
                    </AnimatedItem>
                  );
                })}
              </AnimatedContent>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
