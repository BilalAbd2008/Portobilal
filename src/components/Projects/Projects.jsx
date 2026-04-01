"use client";
import { HiExternalLink, HiCode } from "react-icons/hi";
import SectionTitle from "@/components/SectionTitle/SectionTitle";
import FadeContent from "@/components/reactbits/FadeContent";
import AnimatedContent, { AnimatedItem } from "@/components/reactbits/AnimatedContent";
import { projects } from "@/data/projects";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.container}>
        <SectionTitle
          label="My Work"
          title="Featured Projects"
          subtitle="Here are some of the projects I've worked on, showcasing my technical skills and problem-solving abilities."
        />

        <AnimatedContent className={styles.grid} staggerChildren={0.15}>
          {projects.map((project) => (
            <AnimatedItem key={project.id} direction="up">
              <div className={styles.card}>
                {/* Image */}
                <div className={styles.imageWrapper}>
                  <div className={styles.imagePlaceholder}>
                    <span className={styles.imageIcon}>🚀</span>
                    <span className={styles.imageText}>{project.title}</span>
                  </div>
                  <div className={styles.imageOverlay}>
                    <span className={styles.yearBadge}>{project.year}</span>
                  </div>
                </div>

                {/* Content */}
                <div className={styles.cardContent}>
                  <h3 className={styles.cardTitle}>{project.title}</h3>
                  <p className={styles.cardSubtitle}>{project.subtitle}</p>
                  <p className={styles.cardDesc}>{project.description}</p>

                  {/* Role */}
                  <div className={styles.role}>
                    <HiCode className={styles.roleIcon} />
                    <span>{project.role}</span>
                  </div>

                  {/* Tech Stack */}
                  <div className={styles.techStack}>
                    {project.techStack.map((tech) => (
                      <span key={tech} className={styles.techBadge}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className={styles.cardLinks}>
                    {project.github && project.github !== "#" && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className={styles.cardLink}>
                        <HiCode size={16} />
                        Code
                      </a>
                    )}
                    {project.demo && project.demo !== "#" && (
                      <a href={project.demo} target="_blank" rel="noopener noreferrer" className={styles.cardLinkPrimary}>
                        <HiExternalLink size={16} />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </AnimatedItem>
          ))}
        </AnimatedContent>
      </div>
    </section>
  );
}
