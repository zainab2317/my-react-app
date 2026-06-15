import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail } from 'lucide-react';
import { Github, Linkedin } from '../../components/Icons';
import { portfolioData } from '../../data';
import styles from './About.module.css';

function About() {
  const { personalInfo, skills } = portfolioData;

  // Simple scroll/mount reveal logic
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.active);
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll(`.${styles.reveal}`);
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Group skills by category
  const categories = [...new Set(skills.map(skill => skill.category))];

  return (
    <div className={styles.aboutContainer}>
      <div className="gradient-bg-accent" style={{ top: '10%', left: '5%' }}></div>
      <div className="gradient-bg-accent" style={{ bottom: '20%', right: '5%' }}></div>

      {/* Hero Section */}
      <section className={`${styles.hero} ${styles.reveal}`}>
        <div className={styles.heroText}>
          <span className={styles.badge}>Welcome to my Portfolio</span>
          <h1 className={styles.nameHeading}>
            Hi, I am <span>{personalInfo.name}</span>
          </h1>
          <h2 className={styles.roleHeading}>{personalInfo.title}</h2>
          <p className={styles.bioText}>{personalInfo.bio}</p>
          
          <div className={styles.ctaGroup}>
            <Link to="/products" className={styles.primaryBtn}>
              View My Work <ArrowRight size={18} />
            </Link>
            <Link to="/contact" className={styles.secondaryBtn}>
              Contact Me
            </Link>
          </div>

          <div className={styles.socials}>
            <a href={personalInfo.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Github size={22} />
            </a>
            <a href={personalInfo.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin size={22} />
            </a>
            <a href={`mailto:${personalInfo.socials.email}`} aria-label="Email">
              <Mail size={22} />
            </a>
          </div>
        </div>

        <div className={styles.heroImageContainer}>
          <div className={styles.imageFrame}>
            <img 
              src={personalInfo.profileImage} 
              alt={personalInfo.name} 
              className={styles.profileImg} 
            />
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className={`${styles.skillsSection} ${styles.reveal}`}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Technical Skills</h2>
          <div className={styles.underline}></div>
          <p className={styles.sectionSubtitle}>Here are the technologies I have been working with recently</p>
        </div>

        <div className={styles.skillsGrid}>
          {categories.map((category) => (
            <div key={category} className={styles.skillCard}>
              <h3 className={styles.categoryTitle}>{category}</h3>
              <div className={styles.skillList}>
                {skills
                  .filter((skill) => skill.category === category)
                  .map((skill) => (
                    <div key={skill.name} className={styles.skillItem}>
                      <div className={styles.skillInfo}>
                        <span className={styles.skillName}>{skill.name}</span>
                        <span className={styles.skillPercent}>{skill.level}%</span>
                      </div>
                      <div className={styles.progressBarBg}>
                        <div 
                          className={styles.progressBarFill} 
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default About;
