import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Sun, Moon, Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';

function Navbar({ theme, toggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <NavLink to="/about" className={styles.logo} onClick={closeMenu}>
          Zainab<span>.</span>
        </NavLink>

        {/* Desktop Menu */}
        <div className={styles.navLinks}>
          <NavLink 
            to="/about" 
            className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}
          >
            About Me
          </NavLink>
          <NavLink 
            to="/projects" 
            className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}
          >
            Projects
          </NavLink>
          <NavLink 
            to="/experience" 
            className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}
          >
            Education & Experience
          </NavLink>
          <NavLink 
            to="/resume" 
            className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}
          >
            Resume
          </NavLink>
          <NavLink 
            to="/contact" 
            className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}
          >
            Contact
          </NavLink>

          <button onClick={toggleTheme} className={styles.themeToggle} aria-label="Toggle Theme">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        {/* Mobile Menu Actions */}
        <div className={styles.mobileActions}>
          <button onClick={toggleTheme} className={styles.themeToggle} aria-label="Toggle Theme">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <button onClick={toggleMenu} className={styles.menuToggle} aria-label="Toggle Menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`${styles.mobileMenu} ${isOpen ? styles.menuOpen : ''}`}>
        <NavLink 
          to="/about" 
          className={({ isActive }) => isActive ? `${styles.mobileLink} ${styles.active}` : styles.mobileLink}
          onClick={closeMenu}
        >
          About Me
        </NavLink>
        <NavLink 
          to="/projects" 
          className={({ isActive }) => isActive ? `${styles.mobileLink} ${styles.active}` : styles.mobileLink}
          onClick={closeMenu}
        >
          Projects
        </NavLink>
        <NavLink 
          to="/experience" 
          className={({ isActive }) => isActive ? `${styles.mobileLink} ${styles.active}` : styles.mobileLink}
          onClick={closeMenu}
        >
          Education & Experience
        </NavLink>
        <NavLink 
          to="/resume" 
          className={({ isActive }) => isActive ? `${styles.mobileLink} ${styles.active}` : styles.mobileLink}
          onClick={closeMenu}
        >
          Resume
        </NavLink>
        <NavLink 
          to="/contact" 
          className={({ isActive }) => isActive ? `${styles.mobileLink} ${styles.active}` : styles.mobileLink}
          onClick={closeMenu}
        >
          Contact
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
