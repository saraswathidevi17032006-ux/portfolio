import React, { useState, useEffect } from 'react';
import { ArrowRight, Mail, Download, Github, Linkedin, Code2, ExternalLink } from 'lucide-react';
import './Hero.css';

// Typewriter hook
const ROLES = [
  'Aspiring Full Stack Developer',
  'Web Development Enthusiast',
  'B.Tech IT Student',
  'Problem Solver',
];

const useTypewriter = (words, speed = 90, pause = 2000) => {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    const timeout = isDeleting ? speed / 2 : speed;

    const timer = setTimeout(() => {
      setText(prev =>
        isDeleting ? current.substring(0, prev.length - 1) : current.substring(0, prev.length + 1)
      );

      if (!isDeleting && text === current) {
        setTimeout(() => setIsDeleting(true), pause);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setWordIndex(i => (i + 1) % words.length);
      }
    }, timeout);

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex, words, speed, pause]);

  return text;
};

// Floating particle positions
const PARTICLES = [
  { top: '15%', left: '8%',  dur: '9s',  delay: '0s' },
  { top: '25%', left: '85%', dur: '13s', delay: '1s' },
  { top: '70%', left: '5%',  dur: '11s', delay: '2s' },
  { top: '60%', left: '90%', dur: '8s',  delay: '0.5s' },
  { top: '85%', left: '20%', dur: '14s', delay: '3s' },
  { top: '40%', left: '92%', dur: '10s', delay: '1.5s' },
  { top: '10%', left: '50%', dur: '12s', delay: '2.5s' },
];

const Hero = () => {
  const typedText = useTypewriter(ROLES);

  // Use the actual resume PDF from public/assets
  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/assets/SARASWATHI_DEVI_RESUME.pdf';
    link.download = 'Saraswathi_Devi_P_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="home" className="hero">
      {/* Animated Background */}
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-blob hero-blob-1" />
        <div className="hero-blob hero-blob-2" />
        <div className="particles">
          {PARTICLES.map((p, i) => (
            <div
              key={i}
              className="particle"
              style={{ top: p.top, left: p.left, '--dur': p.dur, '--delay': p.delay }}
            />
          ))}
        </div>
      </div>

      <div className="container hero-content">
        {/* ── LEFT: Text ──────────────────────────────────────────────── */}
        <div className="hero-text-side">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            Available for Opportunities
          </div>

          <p className="hero-greeting">Hello, I'm</p>
          <h1 className="hero-name">Saraswathi Devi P</h1>

          <div className="hero-role-wrap">
            <span className="hero-role-static">I'm an </span>
            <span className="hero-role-typed">{typedText}</span>
            <span className="hero-cursor" aria-hidden="true" />
          </div>

          <p className="hero-intro">
            A passionate <strong>B.Tech IT student</strong> at CMS College of Engineering,
            Coimbatore. I enjoy building practical web applications and continuously
            improving my technical skills in Python, JavaScript, and modern web technologies.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary" id="hero-view-projects">
              View Projects <ArrowRight size={16} />
            </a>
            <a href="#contact" className="btn btn-outline" id="hero-contact">
              <Mail size={16} /> Contact Me
            </a>
            <button
              onClick={handleDownloadResume}
              className="btn btn-outline"
              id="hero-download-resume"
              title="Download Resume PDF"
            >
              <Download size={16} /> Resume
            </button>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/saraswathidevi17032006-ux"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-btn"
              title="GitHub"
              aria-label="GitHub Profile"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/saraswathi-devi-8115903a0"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-btn"
              title="LinkedIn"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:saraswathidevip0@gmail.com"
              className="hero-social-btn"
              title="Email"
              aria-label="Send Email"
            >
              <Mail size={20} />
            </a>
            <a
              href="https://www.codechef.com/users/saraswathidevi"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-btn"
              title="CodeChef"
              aria-label="CodeChef Profile"
            >
              <Code2 size={20} />
            </a>
          </div>
        </div>

        {/* ── RIGHT: Image ─────────────────────────────────────────────── */}
        <div className="hero-image-side">
          <div className="hero-image-wrapper">
            <div className="hero-glow" aria-hidden="true" />
            <div className="hero-ring" aria-hidden="true">
              <div className="hero-ring-inner" />
            </div>
            <img
              src="/assets/profile.jpeg"
              alt="Saraswathi Devi P — B.Tech IT Student"
              className="hero-avatar"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            {/* Fallback avatar */}
            <div className="hero-avatar-fallback" aria-hidden="true">
              SD
            </div>

            {/* Floating info pills */}
            <div className="hero-stats" aria-label="Quick highlights">
              <div className="hero-stat-pill">
                <span>3+</span> Projects
              </div>
              <div className="hero-stat-pill">
                <span>2024</span> Batch
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="hero-scroll-hint" aria-hidden="true">
        <div className="scroll-mouse">
          <div className="scroll-wheel" />
        </div>
        <span>SCROLL</span>
      </div>
    </section>
  );
};

export default Hero;
