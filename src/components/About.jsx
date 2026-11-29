import React, { useEffect } from 'react';
import { User, Briefcase, MapPin, Mail, Globe } from 'lucide-react';
import './About.css';

// Reusable scroll-reveal hook
const useScrollReveal = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.10 }
    );
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
};

const About = () => {
  useScrollReveal();

  const personalDetails = [
    { icon: <User size={15} />,    key: 'Full Name',     val: 'Saraswathi Devi P' },
    { icon: <Briefcase size={15}/>, key: 'Degree',        val: 'B.Tech Information Technology' },
    { icon: <Mail size={15} />,    key: 'Email',          val: 'saraswathidevip0@gmail.com' },
    { icon: <MapPin size={15} />,  key: 'Location',       val: 'Coimbatore, Tamil Nadu, India' },
    { icon: <Globe size={15} />,   key: 'Languages',      val: 'English, Tamil' },
    { icon: <Briefcase size={15}/>, key: 'Status',        val: 'Pursuing B.Tech (2024–2028)' },
    { icon: <User size={15} />,    key: 'Availability',   val: 'Open to Internships & Projects' },
  ];

  return (
    <section id="about" className="section about-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header reveal">
          <span className="section-tag">Get To Know Me</span>
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
        </div>

        {/* Main Grid */}
        <div className="about-grid">
          {/* Left Card: Bio */}
          <div className="glass-card about-card reveal-left">
            <div className="about-card-title">
              <Briefcase size={18} />
              Who I Am
            </div>
            <div className="about-divider" />
            <p className="about-bio">
              I am a <strong>B.Tech Information Technology student</strong> at CMS College of
              Engineering and Technology, affiliated with Anna University, Coimbatore.
              I have knowledge of <strong>Python, C, HTML, CSS, JavaScript, SQL,</strong> and{' '}
              <strong>MongoDB</strong>.
            </p>
            <p className="about-bio" style={{ marginTop: '1rem' }}>
              I am passionate about <strong>web development</strong> and software engineering.
              I enjoy building practical web applications and continuously improving my
              technical skills. My goal is to contribute to impactful software projects
              while growing as a full stack developer.
            </p>

            {/* Personal Details */}
            <div className="about-card-title" style={{ marginTop: '1.75rem' }}>
              <User size={18} />
              Personal Details
            </div>
            <div className="about-divider" />
            <div className="details-grid">
              {personalDetails.map((d, i) => (
                <div key={i} className="detail-item">
                  <span className="detail-icon">{d.icon}</span>
                  <span className="detail-key">{d.key}</span>
                  <span className="detail-val">{d.val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Highlights */}
          <div className="about-right reveal-right">
            {/* Highlights cards */}
            <div className="highlight-cards">
              <div className="highlight-card glass-card">
                <div className="highlight-icon">🎓</div>
                <div className="highlight-label">Institution</div>
                <div className="highlight-value">CMS College of Engineering</div>
                <div className="highlight-sub">Anna University | 2024–2028</div>
              </div>
              <div className="highlight-card glass-card">
                <div className="highlight-icon">💡</div>
                <div className="highlight-label">Focus Area</div>
                <div className="highlight-value">Full Stack Web Dev</div>
                <div className="highlight-sub">Python · JS · MongoDB</div>
              </div>
              <div className="highlight-card glass-card">
                <div className="highlight-icon">🛠️</div>
                <div className="highlight-label">Projects Built</div>
                <div className="highlight-value">3+ Applications</div>
                <div className="highlight-sub">Web Apps & Systems</div>
              </div>
              <div className="highlight-card glass-card">
                <div className="highlight-icon">📍</div>
                <div className="highlight-label">Location</div>
                <div className="highlight-value">Coimbatore</div>
                <div className="highlight-sub">Tamil Nadu, India</div>
              </div>
            </div>

            {/* CTA */}
            <div className="about-cta glass-card">
              <p className="about-cta-text">
                Looking for internship and placement opportunities in web development and software engineering.
              </p>
              <div className="about-cta-buttons">
                <a href="#contact" className="btn btn-primary btn-sm">Get In Touch</a>
                <a href="#projects" className="btn btn-outline btn-sm">See My Work</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
