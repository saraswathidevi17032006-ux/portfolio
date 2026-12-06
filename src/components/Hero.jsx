import React, { useState, useEffect } from 'react';
import { ArrowRight, Mail, Download, Github, Linkedin, Code2, MapPin } from 'lucide-react';
import './Hero.css';

const ROLES = [
  'Full Stack Developer',
  'Web Developer',
  'B.Tech Information Technology Student',
];

/**
 * Smooth typewriter hook that cycles through a list of roles cleanly.
 */
const useTypewriter = (words, typeSpeed = 65, deleteSpeed = 38, pauseMs = 1800) => {
  const [text, setText] = useState(words[0]);
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(true);

  useEffect(() => {
    const current = words[wordIndex % words.length];

    if (isPaused) {
      const pauseTimer = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, pauseMs);
      return () => clearTimeout(pauseTimer);
    }

    const delay = isDeleting ? deleteSpeed : typeSpeed;
    const timer = setTimeout(() => {
      if (isDeleting) {
        const next = current.slice(0, Math.max(0, text.length - 1));
        setText(next);
        if (next.length === 0) {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      } else {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) {
          setIsPaused(true);
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, isDeleting, isPaused, wordIndex, words, typeSpeed, deleteSpeed, pauseMs]);

  return text;
};

const Hero = () => {
  const typedRole = useTypewriter(ROLES);

  return (
    <section id="home" className="hero">
      {/* Subtle Dark Navy Background & Precision Grid */}
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid-pattern" />
        <div className="hero-glow-orb hero-glow-orb-1" />
        <div className="hero-glow-orb hero-glow-orb-2" />
      </div>

      <div className="container hero-content">
        {/* ── LEFT: Introduction, Role & Actions ─────────────────────────── */}
        <div className="hero-text-side">
          <div className="hero-badge">
            <span className="hero-badge-dot" aria-hidden="true" />
            <span>Open to Internships &amp; Opportunities</span>
          </div>

          <p className="hero-greeting">Hello, I&apos;m</p>
          <h1 className="hero-name">
            Saraswathi <span className="hero-name-accent">Devi&nbsp;P</span>
          </h1>

          <div className="hero-role-wrap" aria-live="polite">
            <span className="hero-role-indicator" aria-hidden="true" />
            <span className="hero-role-typed">{typedRole}</span>
            <span className="hero-cursor" aria-hidden="true" />
          </div>

          <p className="hero-intro">
            Hi, I&apos;m Devi, a B.Tech Information Technology student passionate about web
            development and software engineering. I enjoy building practical web applications
            and exploring modern technologies to create useful digital solutions.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn hero-btn-primary" id="hero-view-projects">
              View My Projects <ArrowRight size={16} />
            </a>
            <a href="#contact" className="btn hero-btn-secondary" id="hero-contact">
              <Mail size={16} /> Contact Me
            </a>
            <a
              href="/assets/SARASWATHI_DEVI_RESUME.pdf"
              download="Saraswathi_Devi_P_Resume.pdf"
              className="btn hero-btn-ghost"
              id="hero-download-resume"
              title="Download Resume PDF"
            >
              <Download size={16} /> Download Resume
            </a>
          </div>

          <div className="hero-connect-row">
            <span className="hero-connect-label">Connect</span>
            <div className="hero-socials">
              <a
                href="https://github.com/saraswathidevi17032006-ux"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-btn"
                title="GitHub"
                aria-label="GitHub Profile"
              >
                <Github size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/saraswathi-devi-8115903a0"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-btn"
                title="LinkedIn"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://www.codechef.com/users/saraswathidevi"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-btn"
                title="CodeChef"
                aria-label="CodeChef Profile"
              >
                <Code2 size={18} />
              </a>
              <a
                href="mailto:saraswathidevip0@gmail.com"
                className="hero-social-btn"
                title="Email"
                aria-label="Send Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* ── RIGHT: Profile Photo Frame ─────────────────────────────────── */}
        <div className="hero-image-side">
          <div className="hero-profile-card">
            <div className="hero-photo-stage">
              <div className="hero-photo-ambient" aria-hidden="true" />
              <div className="hero-photo-outer-ring" aria-hidden="true" />

              <div className="hero-photo-frame">
                <img
                  src="/assets/profile.jpeg"
                  alt="Saraswathi Devi P — Full Stack Web Developer"
                  className="hero-avatar"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="hero-avatar-fallback" aria-hidden="true">
                  SD
                </div>
              </div>
            </div>

            <div className="hero-location-pill">
              <MapPin size={14} className="hero-location-icon" aria-hidden="true" />
              <span>Coimbatore, India · B.Tech IT</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
