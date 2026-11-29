import { useEffect, useRef, useState } from 'react';
import { typingRoles } from '../utils/helpers.js';
import { fetchCvUrl } from '../api/cv.js';
import { ASSETS_BASE_URL } from '../config/env.js';

function Home() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [visibleCharacters, setVisibleCharacters] = useState(0);
  const [deleting, setDeleting] = useState(false);
  // 'idle' | 'loading' | 'error'
  const [cvState, setCvState] = useState('idle');
  const sectionRef = useRef(null);

  // Pause the rotating wheel when the Home section is off-screen
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const box = section.querySelector('.profession-box');
    if (!box) return;

    const observer = new IntersectionObserver(
      (entries) => {
        box.style.animationPlayState = entries[0].isIntersecting ? 'running' : 'paused';
      },
      { threshold: 0.01 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const role = typingRoles[roleIndex];
    const delay = !deleting && visibleCharacters === role.length
      ? 1400
      : deleting && visibleCharacters === 0
        ? 300
        : deleting ? 50 : 90;

    const timer = window.setTimeout(() => {
      if (!deleting && visibleCharacters < role.length) {
        setVisibleCharacters((count) => count + 1);
      } else if (deleting && visibleCharacters > 0) {
        setVisibleCharacters((count) => count - 1);
      } else if (!deleting) {
        setDeleting(true);
      } else {
        setDeleting(false);
        setRoleIndex((index) => (index + 1) % typingRoles.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [deleting, roleIndex, visibleCharacters]);

  const currentRole = typingRoles[roleIndex].slice(0, visibleCharacters);

  async function handleCvDownload() {
    if (cvState === 'loading') return;
    setCvState('loading');
    try {
      const url = await fetchCvUrl();
      window.location.href = url;   // triggers browser download
      setCvState('idle');
    } catch {
      setCvState('error');
      // Auto-clear the error after 4 seconds
      setTimeout(() => setCvState('idle'), 4000);
    }
  }
  
  return (
    <section className="home" id="home" ref={sectionRef}>
      <div className="home-content">
        <h3>Hello, My name is</h3>
        <h1><span className="home-name-highlight">Ikageng</span> Sebesho</h1>
        <h3>And I'm <span className="typing-text">{currentRole}</span></h3>
        <p>
          Aspiring AI Infrastructure &amp; Platform Engineer with a background in Chemical Engineering. Focused on designing and deploying scalable AI systems, data pipelines, and production-ready applications.
        </p>

        <div className="social-media">
          <a href="#" aria-label="GitHub"><i className="bx bxl-github"></i></a>
          <a href="#" className="hackerrank-link" aria-label="HackerRank">
            <img src={`${import.meta.env.BASE_URL}hackerrank-logo-png_seeklogo-455716.png`} alt="HackerRank" className="hackerrank-icon" />
          </a>
          <a href="#" aria-label="Instagram"><i className="bx bxl-instagram"></i></a>
          <a href="#" aria-label="LinkedIn"><i className="bx bxl-linkedin"></i></a>
        </div>

        <button
          className="btn"
          onClick={handleCvDownload}
          disabled={cvState === 'loading'}
          aria-label="Download CV"
        >
          {cvState === 'loading' ? 'Downloading…' : 'Download CV'}
        </button>
        {cvState === 'error' && (
          <p role="alert" className="cv-error-notice">
            CV unavailable — please try again.
          </p>
        )}
      </div>

      <div className="home-img">
        <div className="rhombus"></div>
        <div className="person">
          <img src={`${ASSETS_BASE_URL}/Picture1.png`} alt="Ikageng Sebesho" />
        </div>

        <div className="profession-container">
          <div className="profession-box">
            <div className="profession" style={{ '--i': 0 }}>
              <i className="bx bx-code-alt"></i><h3><span className="prof-accent">Python</span><br />Developer</h3>
            </div>
            <div className="profession" style={{ '--i': 1 }}>
              <i className="bx bx-brain"></i><h3><span className="prof-accent">AI</span> Engineer</h3>
            </div>
            <div className="profession" style={{ '--i': 2 }}>
              <i className="bx bx-bot"></i><h3><span className="prof-accent">Applied</span> AI <span className="prof-accent">Developer</span></h3>
            </div>
            <div className="profession" style={{ '--i': 3 }}>
              <i className="bx bx-bulb"></i><h3><span className="prof-accent">Solutions</span> Developer</h3>
            </div>
          </div>
          <span className="arc"></span>
        </div>
      </div>
    </section>
  );
}

export default Home;
