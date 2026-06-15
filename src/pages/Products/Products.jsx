import React, { useState, useEffect } from 'react';
import { ExternalLink, Eye, X } from 'lucide-react';
import { Github } from '../../components/Icons';
import { portfolioData } from '../../data';
import styles from './Products.module.css';

function Products() {
  const { projects } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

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
  }, [selectedCategory]); // Re-observe when filter changes

  // Dynamic list of categories
  const categories = ['All', ...new Set(projects.map((p) => p.category))];

  // Filter projects
  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className={styles.container}>
      <div className="gradient-bg-accent" style={{ top: '15%', right: '10%' }}></div>
      <div className="gradient-bg-accent" style={{ bottom: '10%', left: '5%' }}></div>

      {/* Header */}
      <section className={`${styles.header} ${styles.reveal}`}>
        <h2 className={styles.sectionTitle}>Products & Projects</h2>
        <div className={styles.underline}></div>
        <p className={styles.sectionSubtitle}>
          A showcase of systems, applications, and tools I have built during my studies and internships.
        </p>
      </section>

      {/* Filter Buttons */}
      <div className={`${styles.filters} ${styles.reveal}`}>
        {categories.map((category) => (
          <button
            key={category}
            className={`${styles.filterBtn} ${selectedCategory === category ? styles.filterBtnActive : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className={styles.grid}>
        {filteredProjects.map((project) => (
          <div key={project.id} className={`${styles.card} ${styles.reveal}`}>
            <div className={styles.imageWrapper}>
              <img src={project.image} alt={project.title} className={styles.projectImage} />
              <div className={styles.overlay}>
                <button 
                  onClick={() => setActiveProject(project)} 
                  className={styles.iconBtn} 
                  title="Quick View"
                >
                  <Eye size={20} />
                </button>
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={styles.iconBtn} title="GitHub Repo">
                    <Github size={20} />
                  </a>
                )}
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={styles.iconBtn} title="Live Site">
                    <ExternalLink size={20} />
                  </a>
                )}
              </div>
            </div>
            
            <div className={styles.cardContent}>
              <span className={styles.projectCategory}>{project.category}</span>
              <h3 className={styles.projectTitle}>{project.title}</h3>
              <p className={styles.projectDesc}>{project.description}</p>
              
              <div className={styles.tags}>
                {project.tags.map((tag) => (
                  <span key={tag} className={styles.tagBadge}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {activeProject && (
        <div className={styles.modalOverlay} onClick={() => setActiveProject(null)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button className={styles.closeBtn} onClick={() => setActiveProject(null)} aria-label="Close modal">
              <X size={24} />
            </button>
            
            <div className={styles.modalBody}>
              <div className={styles.modalImageContainer}>
                <img src={activeProject.image} alt={activeProject.title} className={styles.modalImage} />
              </div>
              
              <div className={styles.modalTextContent}>
                <span className={styles.modalCategory}>{activeProject.category}</span>
                <h3 className={styles.modalTitle}>{activeProject.title}</h3>
                
                <h4 className={styles.modalSubheading}>Overview</h4>
                <p className={styles.modalDescription}>{activeProject.longDescription}</p>
                
                <h4 className={styles.modalSubheading}>Technologies Used</h4>
                <div className={styles.modalTags}>
                  {activeProject.tags.map((tag) => (
                    <span key={tag} className={styles.tagBadge}>{tag}</span>
                  ))}
                </div>
                
                <div className={styles.modalActions}>
                  {activeProject.liveUrl && (
                    <a href={activeProject.liveUrl} target="_blank" rel="noopener noreferrer" className={styles.modalPrimaryBtn}>
                      Visit Website <ExternalLink size={16} />
                    </a>
                  )}
                  {activeProject.githubUrl && (
                    <a href={activeProject.githubUrl} target="_blank" rel="noopener noreferrer" className={styles.modalSecondaryBtn}>
                      View Code <Github size={16} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Products;
