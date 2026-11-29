import React, { useState, useEffect } from 'react';
import { Mail, MapPin, Send, Linkedin, Github, CheckCircle, Code2 } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Name is required';
    if (!formData.email.trim()) {
      errs.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Enter a valid email address';
    }
    if (!formData.message.trim()) errs.message = 'Message is required';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
      setTimeout(() => setSubmitted(false), 5000);
    }, 1200);
  };

  const contactItems = [
    {
      icon: <Mail size={18} />,
      label: 'Email',
      value: 'saraswathidevip0@gmail.com',
      href: 'mailto:saraswathidevip0@gmail.com',
    },
    {
      icon: <MapPin size={18} />,
      label: 'Location',
      value: 'Coimbatore, Tamil Nadu, India',
      href: 'https://maps.google.com/?q=Coimbatore,Tamil+Nadu',
    },
    {
      icon: <Linkedin size={18} />,
      label: 'LinkedIn',
      value: 'linkedin.com/in/saraswathi-devi-8115903a0',
      href: 'https://www.linkedin.com/in/saraswathi-devi-8115903a0',
    },
    {
      icon: <Github size={18} />,
      label: 'GitHub',
      value: 'github.com/saraswathidevi17032006-ux',
      href: 'https://github.com/saraswathidevi17032006-ux',
    },
    {
      icon: <Code2 size={18} />,
      label: 'CodeChef',
      value: 'codechef.com/users/saraswathidevi',
      href: 'https://www.codechef.com/users/saraswathidevi',
    },
  ];

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        {/* Header */}
        <div className="section-header reveal">
          <span className="section-tag">Get In Touch</span>
          <h2 className="section-title">
            Contact <span className="gradient-text">Me</span>
          </h2>
        </div>

        <div className="contact-grid">
          {/* ── Left: Contact Info ───────────────────────────────────── */}
          <div className="glass-card contact-info-card reveal-left">
            <h3 className="contact-info-title">Let's Connect!</h3>
            <p className="contact-info-sub">
              I'm open to internship opportunities, project collaborations, and placement
              discussions. Feel free to reach out — I'd love to connect!
            </p>

            <div className="contact-items">
              {contactItems.map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  className="contact-item"
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={`${item.label}: ${item.value}`}
                >
                  <div className="contact-item-icon">{item.icon}</div>
                  <div>
                    <div className="contact-item-label">{item.label}</div>
                    <div className="contact-item-value">{item.value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Buttons */}
            <div className="contact-social-row">
              <a
                href="https://github.com/saraswathidevi17032006-ux"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-btn"
                id="contact-github-link"
                aria-label="GitHub"
              >
                <Github size={15} /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/saraswathi-devi-8115903a0"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-btn"
                id="contact-linkedin-link"
                aria-label="LinkedIn"
              >
                <Linkedin size={15} /> LinkedIn
              </a>
              <a
                href="https://www.codechef.com/users/saraswathidevi"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-btn"
                id="contact-codechef-link"
                aria-label="CodeChef"
              >
                <Code2 size={15} /> CodeChef
              </a>
            </div>
          </div>

          {/* ── Right: Contact Form ──────────────────────────────────── */}
          <div className="glass-card contact-form-card reveal-right">
            <h3 className="contact-form-title">Send a Message</h3>
            <p className="contact-form-sub">
              Fill out the form and I'll get back to you as soon as possible.
            </p>

            {submitted && (
              <div className="success-toast" role="alert">
                <CheckCircle size={18} />
                Thank you! Your message was sent successfully. I'll reply soon.
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-name" className="form-label">Your Name *</label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    className={`form-input ${errors.name ? 'input-error' : ''}`}
                    placeholder="Jane Doe"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                  />
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="contact-email" className="form-label">Email Address *</label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    className={`form-input ${errors.email ? 'input-error' : ''}`}
                    placeholder="jane@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="contact-subject" className="form-label">Subject</label>
                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  className="form-input"
                  placeholder="Internship Opportunity / Collaboration..."
                  value={formData.subject}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message" className="form-label">Message *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  className={`form-textarea ${errors.message ? 'input-error' : ''}`}
                  placeholder="Tell me about the opportunity or project..."
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                />
                {errors.message && <span className="form-error">{errors.message}</span>}
              </div>

              <button
                type="submit"
                className="btn btn-primary w-full form-submit-btn"
                id="contact-submit-btn"
                disabled={loading}
              >
                {loading ? (
                  <>Sending...</>
                ) : (
                  <><Send size={16} /> Send Message</>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
