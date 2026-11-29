import React, { useEffect } from 'react';
import { Download, FileText, GraduationCap, Code, Phone, MapPin } from 'lucide-react';
import './Resume.css';

const Resume = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const highlights = [
    {
      icon: <GraduationCap size={18} />,
      title: 'Education',
      value: 'B.Tech IT — 2024–2028',
    },
    {
      icon: <MapPin size={18} />,
      title: 'Location',
      value: 'Coimbatore, Tamil Nadu',
    },
    {
      icon: <Code size={18} />,
      title: 'Projects',
      value: '3+ Web Applications',
    },
    {
      icon: <Phone size={18} />,
      title: 'Phone',
      value: '+91 81290 47674',
    },
  ];

  return (
    <section id="resume" className="section resume-section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">Career Profile</span>
          <h2 className="section-title">
            My <span className="gradient-text">Resume</span>
          </h2>
        </div>

        <div className="glass-card resume-card reveal">
          {/* Animated File Icon */}
          <div className="resume-icon-wrap" aria-hidden="true">
            <FileText size={32} />
          </div>

          <h3 className="resume-heading">Saraswathi Devi P</h3>
          <p className="resume-subtitle">
            Aspiring Full Stack Web Developer · B.Tech Information Technology Student
          </p>

          {/* Quick Info */}
          <div className="resume-highlights">
            {highlights.map((h, i) => (
              <div key={i} className={`highlight-box reveal delay-${(i + 1) * 100}`}>
                <div className="highlight-icon">{h.icon}</div>
                <div className="highlight-title">{h.title}</div>
                <div className="highlight-value">{h.value}</div>
              </div>
            ))}
          </div>

          {/* Career Objective — taken directly from real resume PDF */}
          <div className="resume-objective">
            <h4 className="resume-obj-title">Career Objective</h4>
            <p className="resume-summary">
              To build a successful career in the IT industry by utilizing my technical knowledge, programming
              skills, and passion for technology. Seeking an opportunity to apply my skills in real-world
              projects, gain practical experience, and continuously enhance my abilities in software development.
              Aspiring to become a skilled IT professional by learning emerging technologies, embracing new
              challenges, and contributing to organizational growth.
            </p>
          </div>

          {/* Skills row */}
          <div className="resume-skills-row">
            {['Python', 'C', 'HTML', 'CSS', 'JavaScript', 'SQL', 'MongoDB',
              'Git', 'GitHub', 'VS Code', 'React.js', 'Node.js', 'Express.js'].map((s, i) => (
              <span key={i} className="resume-skill-tag">{s}</span>
            ))}
          </div>

          {/* Download Button — links to actual PDF */}
          <a
            href="/assets/SARASWATHI_DEVI_RESUME.pdf"
            download="Saraswathi_Devi_P_Resume.pdf"
            className="btn btn-primary resume-download-btn"
            id="resume-download-btn"
          >
            <Download size={18} />
            Download Resume PDF
          </a>

          <p className="resume-note">
            📄 Downloads your actual resume PDF · saraswathidevip0@gmail.com
          </p>
        </div>
      </div>
    </section>
  );
};

export default Resume;

