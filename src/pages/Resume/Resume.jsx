import React, { useEffect } from 'react';
import { Download, Award, Languages, CheckCircle, FileText } from 'lucide-react';
import { portfolioData } from '../../data';
import styles from './Resume.module.css';

function Resume() {
  const { resume, personalInfo, skills } = portfolioData;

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

  const handleDownload = () => {
    // Standard mock download alert for developer template validation
    alert("Downloading Zainab's Resume PDF (Mock Action - replace the URL in data.js with your real PDF file link!)");
  };

  return (
    <div className={styles.container}>
      <div className="gradient-bg-accent" style={{ top: '10%', right: '10%' }}></div>
      <div className="gradient-bg-accent" style={{ bottom: '15%', left: '5%' }}></div>

      {/* Header */}
      <section className={`${styles.header} ${styles.reveal}`}>
        <h2 className={styles.sectionTitle}>Interactive Resume</h2>
        <div className={styles.underline}></div>
        <p className={styles.sectionSubtitle}>
          An overview of my professional qualifications, certifications, and languages.
        </p>
      </section>

      {/* Resume Layout Board */}
      <div className={`${styles.resumePaper} ${styles.reveal}`}>
        {/* Header segment of CV */}
        <div className={styles.paperHeader}>
          <div>
            <h3 className={styles.candidateName}>{personalInfo.name}</h3>
            <p className={styles.candidateTitle}>{personalInfo.title}</p>
          </div>
          <button 
            onClick={handleDownload} 
            className={styles.downloadBtn}
            title="Download PDF Version"
          >
            <Download size={18} /> Download CV
          </button>
        </div>

        {/* Paper Body */}
        <div className={styles.paperBody}>
          
          {/* Main Info Side (Left) */}
          <div className={styles.mainColumn}>
            
            {/* Summary */}
            <div className={styles.section}>
              <h4 className={styles.paperSectionTitle}>
                <FileText size={18} /> Professional Summary
              </h4>
              <p className={styles.summaryText}>{resume.summary}</p>
            </div>

            {/* Certifications */}
            <div className={styles.section}>
              <h4 className={styles.paperSectionTitle}>
                <Award size={18} /> Certifications & Licenses
              </h4>
              <div className={styles.certList}>
                {resume.certifications.map((cert, index) => (
                  <div key={index} className={styles.certCard}>
                    <div className={styles.certIcon}>
                      <Award size={20} />
                    </div>
                    <div className={styles.certContent}>
                      <h5 className={styles.certName}>{cert.name}</h5>
                      <p className={styles.certIssuer}>{cert.issuer} • {cert.year}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Details Side (Right) */}
          <div className={styles.sidebarColumn}>
            
            {/* Languages */}
            <div className={styles.section}>
              <h4 className={styles.paperSectionTitle}>
                <Languages size={18} /> Languages
              </h4>
              <ul className={styles.langList}>
                {resume.languages.map((lang, index) => (
                  <li key={index} className={styles.langItem}>
                    <CheckCircle size={14} className={styles.bulletCheck} />
                    <span>{lang}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Core Strengths */}
            <div className={styles.section}>
              <h4 className={styles.paperSectionTitle}>
                Core Strengths
              </h4>
              <div className={styles.strengthsGrid}>
                {skills.slice(0, 5).map((skill, index) => (
                  <span key={index} className={styles.strengthBadge}>
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Additional info badge */}
            <div className={styles.infoBox}>
              <h5>Looking for Internships</h5>
              <p>Available for winter 2026/summer 2027 technical placement opportunities.</p>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Resume;
