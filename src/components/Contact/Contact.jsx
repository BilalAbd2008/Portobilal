"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { HiMail, HiLocationMarker, HiArrowUp } from "react-icons/hi";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import SectionTitle from "@/components/SectionTitle/SectionTitle";
import FadeContent from "@/components/reactbits/FadeContent";
import styles from "./Contact.module.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoLink = `mailto:abdurrohmanbilaol.2008@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Hi, I'm ${formData.name} (${formData.email}).\n\n${formData.message}`)}`;
    window.open(mailtoLink, "_blank");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.bgGlow} />
      <div className={styles.container}>
        <SectionTitle
          label="Get in Touch"
          title="Let's Work Together"
          subtitle="Have a project in mind or want to collaborate? I'd love to hear from you."
        />

        <div className={styles.grid}>
          {/* Left - Info */}
          <FadeContent direction="left" delay={0.1} className={styles.info}>
            <div className={styles.infoCard}>
              <h3 className={styles.infoTitle}>Contact Information</h3>
              <p className={styles.infoDesc}>
                Feel free to reach out through any of the following channels. I typically respond within 24 hours.
              </p>

              <div className={styles.infoItems}>
                <a href="mailto:abdurrohmanbilaol.2008@gmail.com" className={styles.infoItem}>
                  <div className={styles.infoIcon}><HiMail /></div>
                  <div>
                    <span className={styles.infoLabel}>Email</span>
                    <span className={styles.infoValue}>abdurrohmanbilaol.2008@gmail.com</span>
                  </div>
                </a>
                <div className={styles.infoItem}>
                  <div className={styles.infoIcon}><HiLocationMarker /></div>
                  <div>
                    <span className={styles.infoLabel}>Location</span>
                    <span className={styles.infoValue}>Bogor, Indonesia</span>
                  </div>
                </div>
              </div>

              <div className={styles.socialLinks}>
                <span className={styles.socialLabel}>Follow me</span>
                <div className={styles.socialIcons}>
                  <a href="https://github.com/BilalAbd2008" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="GitHub">
                    <FaGithub size={18} />
                  </a>
                  <a href="https://www.linkedin.com/in/bilalabd" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="LinkedIn">
                    <FaLinkedin size={18} />
                  </a>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Instagram">
                    <FaInstagram size={18} />
                  </a>
                </div>
              </div>
            </div>
          </FadeContent>

          {/* Right - Form */}
          <FadeContent direction="right" delay={0.2} className={styles.formWrapper}>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="contact-name" className={styles.formLabel}>Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className={styles.formInput}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="contact-email" className={styles.formLabel}>Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    required
                    className={styles.formInput}
                  />
                </div>
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="contact-subject" className={styles.formLabel}>Subject</label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What's this about?"
                  required
                  className={styles.formInput}
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="contact-message" className={styles.formLabel}>Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  required
                  rows={5}
                  className={styles.formTextarea}
                />
              </div>
              <motion.button
                type="submit"
                className={styles.submitBtn}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Send Message
              </motion.button>
            </form>
          </FadeContent>
        </div>
      </div>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContainer}>
          <div className={styles.footerLeft}>
            <span className={styles.footerLogo}>
              <span className={styles.footerLogoIcon}>B</span>
              Bilal
            </span>
            <p className={styles.footerCopy}>
              © {new Date().getFullYear()} Muhammad Bilal Abdurrohman. All rights reserved.
            </p>
          </div>
          <button onClick={scrollToTop} className={styles.backToTop} aria-label="Back to top">
            <HiArrowUp size={18} />
          </button>
        </div>
      </footer>
    </section>
  );
}
