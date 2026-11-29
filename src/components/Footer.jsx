import React from 'react';
import { Github, Linkedin, Mail, Code2, Download, ArrowUp } from 'lucide-react';
import './Footer.css';

const NAV_LINKS = [
  { name: 'Home',      href: '#home' },
  { name: 'About',     href: '#about' },
  { name: 'Skills',    href: '#skills' },
  { name: 'Projects',  href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Resume',    href: '#resume' },
  { name: 'Contact',   href: '#contact' },
];

const Footer = () => {
  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/assets/SARASWATHI_DEVI_RESUME.pdf';
    link.download = 'Saraswathi_Devi_P_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer-inner">
        {/* Logo & Tagline */}
        <div className="footer-brand">
          <a href="#home" className="footer-logo" aria-label="Back to top">
            <span className="footer-logo-name">Saraswathi</span><span className="footer-logo-dot">.dev</span>
          </a>
          <p className="footer-tagline">
            B.Tech IT Student · Aspiring Full Stack Developer · Open to Opportunities
          </p>
          <p className="footer-location">📍 Coimbatore, Tamil Nadu, India</p>
          <button onClick={handleDownloadResume} className="footer-resume-btn">
            <Download size={14} /> Download Resume
          </button>
        </div>

        {/* Nav Links */}
        <nav className="footer-nav" aria-label="Footer navigation">
          <p className="footer-nav-title">Quick Links</p>
          {NAV_LINKS.map(link => (
            <a key={link.name} href={link.href} className="footer-nav-link">{link.name}</a>
          ))}
        </nav>

        {/* Social Icons */}
        <div className="footer-connect">
          <p className="footer-nav-title">Connect</p>
          <div className="footer-socials" aria-label="Social links">
            <a
              href="https://github.com/saraswathidevi17032006-ux"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn github"
              aria-label="GitHub"
              title="GitHub"
              id="footer-github"
            >
              <Github size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/saraswathi-devi-8115903a0"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn linkedin"
              aria-label="LinkedIn"
              title="LinkedIn"
              id="footer-linkedin"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="mailto:saraswathidevip0@gmail.com"
              className="footer-social-btn mail"
              aria-label="Email"
              title="Email"
              id="footer-email"
            >
              <Mail size={18} />
            </a>
            <a
              href="https://www.codechef.com/users/saraswathidevi"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn codechef"
              aria-label="CodeChef"
              title="CodeChef"
              id="footer-codechef"
            >
              <Code2 size={18} />
            </a>
          </div>
          <a href="mailto:saraswathidevip0@gmail.com" className="footer-email-link">
            saraswathidevip0@gmail.com
          </a>
        </div>
      </div>

      <div className="footer-divider" />

      {/* Bottom Row */}
      <div className="container footer-bottom">
        <p className="footer-copy">
          © {new Date().getFullYear()} <strong>Saraswathi Devi P</strong> — All rights reserved.
        </p>
        <p className="footer-made">
          Made with <span className="footer-heart">♥</span> using React.js
        </p>
        <button
          onClick={scrollToTop}
          className="footer-scroll-top"
          aria-label="Scroll to top"
          title="Back to top"
        >
          <ArrowUp size={16} />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
