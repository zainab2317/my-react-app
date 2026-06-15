import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import About from './pages/About/About';
import Products from './pages/Products/Products';
import Experience from './pages/Experience/Experience';
import Resume from './pages/Resume/Resume';
import Contact from './pages/Contact/Contact';

function App() {
  // Read theme from localStorage or default to dark
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme || 'dark';
  });

  // Apply theme attribute on index html element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  return (
    <BrowserRouter>
      <div className="app-container">
        {/* Navigation Bar */}
        <Navbar theme={theme} toggleTheme={toggleTheme} />

        {/* Dynamic Pages */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/about" replace />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/contact" element={<Contact />} />
            {/* Catch-all Redirect */}
            <Route path="*" element={<Navigate to="/about" replace />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer style={{
          textAlign: 'center',
          padding: '2rem 1.5rem',
          borderTop: '1px solid var(--border-color)',
          fontSize: '0.9rem',
          color: 'var(--text-secondary)',
          backgroundColor: 'var(--bg-secondary)',
          zIndex: 10
        }}>
          <div style={{ maxWidth: 'var(--max-width)', margin: '0 auto' }}>
            <p>&copy; {new Date().getFullYear()} Zainab. All rights reserved.</p>
            <p style={{ marginTop: '0.4rem', fontSize: '0.8rem', opacity: 0.7 }}>
              Designed as a modern IT portfolio. Powered by React, Vite, and CSS Modules.
            </p>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
