import React, { useEffect } from 'react';
import { Briefcase, GraduationCap, Calendar, Award } from 'lucide-react';
import { portfolioData } from '../../data';
import styles from './Experience.module.css';

function Experience() {
  const { education, experience } = portfolioData;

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

  return (
    <div className={styles.container}>
      <div className="gradient-bg-accent" style={{ top: '20%', left: '5%' }}></div>
      <div className="gradient-bg-accent" style={{ bottom: '20%', right: '5%' }}></div>

      {/* Header */}
      <section className={`${styles.header} ${styles.reveal}`}>
        <h2 className={styles.sectionTitle}>Education & Experience</h2>
        <div className={styles.underline}></div>
        <p className={styles.sectionSubtitle}>
          My academic qualifications and hands-on professional experiences in the IT industry.
        </p>
      </section>

      {/* Timeline Columns */}
      <div className={styles.timelineWrapper}>
        
        {/* Education Timeline */}
        <div className={`${styles.column} ${styles.reveal}`}>
          <div className={styles.columnHeader}>
            <GraduationCap size={28} className={styles.columnIcon} />
            <h3 className={styles.columnTitle}>Education</h3>
          </div>
          
          <div className={styles.timeline}>
            {education.map((edu, index) => (
              <div key={index} className={styles.timelineItem}>
                <div className={styles.timelineMarker}>
                  <div className={styles.markerCircle}>
                    <GraduationCap size={14} />
                  </div>
                </div>
                
                <div className={styles.timelineContent}>
                  <div className={styles.timePeriod}>
                    <Calendar size={14} /> {edu.period}
                  </div>
                  <h4 className={styles.itemTitle}>{edu.degree}</h4>
                  <h5 className={styles.itemSubtitle}>{edu.institution}</h5>
                  {edu.grade && (
                    <div className={styles.gradeBadge}>
                      <Award size={14} /> {edu.grade}
                    </div>
                  )}
                  <p className={styles.itemDetails}>{edu.details}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Experience Timeline */}
        <div className={`${styles.column} ${styles.reveal}`}>
          <div className={styles.columnHeader}>
            <Briefcase size={28} className={styles.columnIcon} />
            <h3 className={styles.columnTitle}>Experience</h3>
          </div>
          
          <div className={styles.timeline}>
            {experience.map((exp, index) => (
              <div key={index} className={styles.timelineItem}>
                <div className={styles.timelineMarker}>
                  <div className={styles.markerCircle}>
                    <Briefcase size={14} />
                  </div>
                </div>
                
                <div className={styles.timelineContent}>
                  <div className={styles.timePeriod}>
                    <Calendar size={14} /> {exp.period}
                  </div>
                  <h4 className={styles.itemTitle}>{exp.role}</h4>
                  <h5 className={styles.itemSubtitle}>{exp.company}</h5>
                  
                  <ul className={styles.bulletList}>
                    {exp.description.map((bullet, idx) => (
                      <li key={idx} className={styles.bulletItem}>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default Experience;
