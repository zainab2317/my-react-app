import React, { useState, useEffect } from 'react';
import { Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { Github, Linkedin } from '../../components/Icons';
import { portfolioData } from '../../data';
import styles from './Contact.module.css';

function Contact() {
  const { personalInfo } = portfolioData;
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, submitting, success, error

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      return;
    }
    
    setStatus('submitting');
    
    // Simulate a successful form submission API call
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Reset status back to idle after 5 seconds
      setTimeout(() => {
        setStatus('idle');
      }, 5000);
    }, 1500);
  };

  return (
    <div className={styles.container}>
      <div className="gradient-bg-accent" style={{ top: '15%', left: '10%' }}></div>
      <div className="gradient-bg-accent" style={{ bottom: '10%', right: '5%' }}></div>

      {/* Header */}
      <section className={`${styles.header} ${styles.reveal}`}>
        <h2 className={styles.sectionTitle}>Get In Touch</h2>
        <div className={styles.underline}></div>
        <p className={styles.sectionSubtitle}>
          Have a question or want to work together? Feel free to send me a message!
        </p>
      </section>

      <div className={styles.contentGrid}>
        
        {/* Info Column (Left) */}
        <div className={`${styles.infoColumn} ${styles.reveal}`}>
          <h3 className={styles.columnTitle}>Contact Info</h3>
          <p className={styles.columnDesc}>
            Fill out the form to contact me, or reach out directly via email or social networks.
          </p>

          <div className={styles.infoCards}>
            {/* Email Card */}
            <a href={`mailto:${personalInfo.socials.email}`} className={styles.infoCard}>
              <div className={styles.cardIcon}>
                <Mail size={22} />
              </div>
              <div className={styles.cardText}>
                <h4>Email Address</h4>
                <p>{personalInfo.socials.email}</p>
              </div>
            </a>

            {/* Location Card */}
            <div className={styles.infoCard}>
              <div className={styles.cardIcon}>
                <MapPin size={22} />
              </div>
              <div className={styles.cardText}>
                <h4>Current Location</h4>
                <p>Mumbai, India</p> {/* Default dynamic location mockup */}
              </div>
            </div>
          </div>

          <h3 className={styles.columnTitle} style={{ marginTop: '2.5rem' }}>Social Networks</h3>
          <div className={styles.socialGrid}>
            <a href={personalInfo.socials.github} target="_blank" rel="noopener noreferrer" className={styles.socialCard}>
              <Github size={20} /> Github
            </a>
            <a href={personalInfo.socials.linkedin} target="_blank" rel="noopener noreferrer" className={styles.socialCard}>
              <Linkedin size={20} /> LinkedIn
            </a>
          </div>
        </div>

        {/* Form Column (Right) */}
        <div className={`${styles.formColumn} ${styles.reveal}`}>
          {status === 'success' ? (
            <div className={styles.successMessage}>
              <CheckCircle2 size={56} className={styles.successIcon} />
              <h3>Message Sent Successfully!</h3>
              <p>Thank you for reaching out, Zainab will get back to you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.contactForm}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  className={styles.formInput}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  required
                  className={styles.formInput}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="How can I help you?"
                  className={styles.formInput}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message..."
                  required
                  rows="5"
                  className={styles.formInput}
                ></textarea>
              </div>

              {status === 'error' && (
                <p className={styles.errorText}>Please fill in all required fields correctly.</p>
              )}

              <button 
                type="submit" 
                disabled={status === 'submitting'} 
                className={styles.submitBtn}
              >
                {status === 'submitting' ? 'Sending...' : 'Send Message'} 
                <Send size={16} style={{ marginLeft: '0.5rem' }} />
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}

export default Contact;
