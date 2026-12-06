import React, { useEffect, useState } from 'react';
import { Code2, Layout, Server, Database, Wrench } from 'lucide-react';
import './Skills.css';

/**
 * Clean vector icons for each technology in the stack.
 */
const TechIcon = ({ id }) => {
  switch (id) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M11.9 2C7.4 2 7.8 3.9 7.8 3.9v2h4.2v.6H6.1S3 6.1 3 10.6s2.7 4.4 2.7 4.4h1.6v-2.1s-.1-2.7 2.6-2.7h4.3s2.5 0 2.5-2.4V4.5S17.1 2 11.9 2Zm-2.3 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
            fill="#4B8BBE"
          />
          <path
            d="M12.1 22c4.5 0 4.1-1.9 4.1-1.9v-2H12v-.6h5.9s3.1.4 3.1-4.1-2.7-4.4-2.7-4.4h-1.6v2.1s.1 2.7-2.6 2.7H9.8s-2.5 0-2.5 2.4v3.3S6.9 22 12.1 22Zm2.3-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
            fill="#FFD43B"
          />
        </svg>
      );
    case 'c':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2.5 20.5 7.4v9.2L12 21.5 3.5 16.6V7.4L12 2.5Z"
            fill="#283593"
            stroke="#5C8DBC"
            strokeWidth="1.2"
          />
          <path
            d="M15.4 9.7a4.2 4.2 0 1 0 0 4.6"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" fill="#F7DF1E" />
          <path
            d="M10.8 14.8c0 1.6-.9 2.4-2.3 2.4-.9 0-1.6-.4-2-1l1.2-.8c.2.4.5.6.9.6.5 0 .8-.2.8-.9v-4.2h1.4v3.9Zm2.3 1c.4.7 1.1 1.2 2.2 1.2 1.3 0 2.2-.7 2.2-1.8 0-1.1-.7-1.6-1.9-2.1l-.5-.2c-.6-.3-.9-.5-.9-.9s.3-.7.8-.7c.5 0 .8.2 1.1.7l1.2-.8c-.5-.8-1.2-1.2-2.3-1.2-1.3 0-2.1.8-2.1 1.8 0 1.1.6 1.6 1.8 2.1l.5.2c.7.3 1 .5 1 1 0 .4-.4.7-1 .7-.6 0-1.1-.3-1.4-.8l-1.1.8Z"
            fill="#111827"
          />
        </svg>
      );
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" fill="#E34F26" />
          <path d="M12 4.4v15.1l5.2-1.4L18.4 4.4H12Z" fill="#EF652A" />
          <path
            d="M7.5 7.5h9l-.3 2.2H9.9l.2 2.1h5.8l-.6 5.2-3.3.9-3.3-.9-.2-2.4h2.1l.1 1.1 1.3.4 1.3-.4.2-1.9H8.1L7.5 7.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" fill="#1572B6" />
          <path d="M12 4.4v15.1l5.2-1.4L18.4 4.4H12Z" fill="#33A9DC" />
          <path
            d="M7.6 7.5h8.9l-.3 2.2H11.6l-.1 1.6h4.4l-.6 5.4-3.3.9-3.3-.9-.2-2.3h2.1l.1 1 1.3.4 1.3-.4.2-2H8l.2-2.1h3.5l.1-1.6H7.8l-.2-2.2Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.4"
          />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2.5 20.5 7.4v9.2L12 21.5 3.5 16.6V7.4L12 2.5Z"
            fill="rgba(83, 158, 67, 0.16)"
            stroke="#539E43"
            strokeWidth="1.6"
          />
          <path
            d="M9.5 15.2V9l5 6.2V9"
            stroke="#68C156"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'express':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect
            x="2.5"
            y="4.5"
            width="19"
            height="15"
            rx="4"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="rgba(124, 92, 252, 0.12)"
          />
          <path
            d="M6.5 14.5c0-2.5 1.3-4.2 3-4.2 1.5 0 2.5 1.1 2.5 2.7H7.4c.2 1.1 1 1.7 2.1 1.7.8 0 1.4-.3 1.9-.7m2-3.5 3.8 4.2m0-4.2-3.8 4.2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2.5s5 4.9 5 10.6c0 4.1-2.5 6.8-4.5 8l-.5 1.4-.5-1.4C9.5 19.9 7 17.2 7 13.1 7 7.4 12 2.5 12 2.5Z"
            fill="#47A248"
          />
          <path d="M12 6.5v14" stroke="#A7F3D0" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'sql':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.2" rx="7.5" ry="2.8" stroke="#38BDF8" strokeWidth="1.6" fill="rgba(56, 189, 248, 0.14)" />
          <path d="M4.5 6.2v11.6c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6.2" stroke="#38BDF8" strokeWidth="1.6" />
          <path d="M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8" stroke="#38BDF8" strokeWidth="1.6" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect
            x="12"
            y="2.6"
            width="13.3"
            height="13.3"
            rx="2.2"
            transform="rotate(45 12 2.6)"
            fill="#F05032"
          />
          <circle cx="12" cy="8.5" r="1.4" fill="#FFFFFF" />
          <circle cx="12" cy="15.5" r="1.4" fill="#FFFFFF" />
          <circle cx="15.5" cy="12" r="1.4" fill="#FFFFFF" />
          <path d="M12 9.9v4.2m-1.5-7 1.5 1.5m0 0 2.5 2.5" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.59 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.89-.01-1.74-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.96c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.25C22 6.59 17.52 2 12 2Z"
          />
        </svg>
      );
    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="m16.8 3.2-7.9 7.3-4.3-3.3L3 8.1v7.8l1.6.9 4.3-3.3 7.9 7.3 4.2-1.8V5l-4.2-1.8Zm0 4.3v9l-5.2-4.5 5.2-4.5Z"
            fill="#007ACC"
          />
        </svg>
      );
    case 'vercel':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 3.5 21.5 20h-19L12 3.5Z" />
        </svg>
      );
    default:
      return null;
  }
};

const SKILL_CATEGORIES = [
  {
    id: 'languages',
    label: 'Languages',
    category: 'Programming Languages',
    subtitle: 'Core logic, problem solving & scripting',
    icon: <Code2 size={18} />,
    spanClass: 'bento-span-6',
    tileLayout: 'tiles-3col',
    skills: [
      { id: 'python',     name: 'Python',     role: 'Scripting & Logic',    color: '#4B8BBE' },
      { id: 'c',          name: 'C',          role: 'Systems & Basics',     color: '#5C8DBC' },
      { id: 'javascript', name: 'JavaScript', role: 'ES6+ & Web Logic',     color: '#F7DF1E' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    category: 'Frontend Development',
    subtitle: 'Responsive interfaces & interactive UI',
    icon: <Layout size={18} />,
    spanClass: 'bento-span-6',
    tileLayout: 'tiles-3col',
    skills: [
      { id: 'html5', name: 'HTML5',    role: 'Semantic Structure', color: '#E34F26' },
      { id: 'css3',  name: 'CSS3',     role: 'Modern Layouts',     color: '#33A9DC' },
      { id: 'react', name: 'React.js', role: 'Component UI',       color: '#61DAFB' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    category: 'Backend Development',
    subtitle: 'Server-side logic & REST APIs',
    icon: <Server size={18} />,
    spanClass: 'bento-span-4',
    tileLayout: 'tiles-stack',
    skills: [
      { id: 'nodejs',  name: 'Node.js',    role: 'Runtime Environment', color: '#68C156' },
      { id: 'express', name: 'Express.js', role: 'API Framework',       color: '#818CF8' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    category: 'Databases',
    subtitle: 'Document & relational storage',
    icon: <Database size={18} />,
    spanClass: 'bento-span-4',
    tileLayout: 'tiles-stack',
    skills: [
      { id: 'mongodb', name: 'MongoDB', role: 'NoSQL Documents',    color: '#47A248' },
      { id: 'sql',     name: 'SQL',     role: 'Relational Queries', color: '#38BDF8' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    category: 'Tools & Platforms',
    subtitle: 'Version control, IDE & deployment',
    icon: <Wrench size={18} />,
    spanClass: 'bento-span-4',
    tileLayout: 'tiles-2col',
    skills: [
      { id: 'git',    name: 'Git',     role: 'Version Control', color: '#F05032' },
      { id: 'github', name: 'GitHub',  role: 'Collaboration',   color: '#A78BFA' },
      { id: 'vscode', name: 'VS Code', role: 'Code Editor',     color: '#007ACC' },
      { id: 'vercel', name: 'Vercel',  role: 'Hosting & CI',    color: '#60A5FA' },
    ],
  },
];

const Skills = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const visibleCategories =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeFilter);

  return (
    <section id="skills" className="section skills-section">
      {/* Ambient subtle blue-indigo glow */}
      <div className="skills-ambient" aria-hidden="true" />

      <div className="container skills-container">
        {/* Section Heading */}
        <div className="section-header reveal">
          <span className="section-tag">Technical Stack</span>
          <h2 className="section-title">
            Skills &amp; <span className="gradient-text">Technologies</span>
          </h2>
          <p className="section-subtitle">
            Core technologies and tools I use to design, build, and deploy full-stack web applications
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="skills-filter-bar reveal" role="tablist" aria-label="Filter skills by category">
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === 'all'}
            className={`skills-filter-tab ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            All Stack
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === cat.id}
              className={`skills-filter-tab ${activeFilter === cat.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Bento Architecture Grid */}
        <div
          className={`skills-bento-grid ${activeFilter !== 'all' ? 'is-filtered' : ''}`}
        >
          {visibleCategories.map((cat) => (
            <div
              key={cat.id}
              className={`glass-card skills-panel ${
                activeFilter === 'all' ? cat.spanClass : 'bento-span-full'
              }`}
            >
              <div className="skills-panel-header">
                <div className="skills-panel-title-wrap">
                  <div className="skills-panel-icon" aria-hidden="true">
                    {cat.icon}
                  </div>
                  <div>
                    <h3 className="skills-panel-title">{cat.category}</h3>
                    <p className="skills-panel-sub">{cat.subtitle}</p>
                  </div>
                </div>
                <span className="skills-count-badge" aria-label={`${cat.skills.length} skills`}>
                  {String(cat.skills.length).padStart(2, '0')}
                </span>
              </div>

              <div
                className={`skills-tile-grid ${
                  activeFilter === 'all' ? cat.tileLayout : 'tiles-filtered'
                }`}
              >
                {cat.skills.map((skill) => (
                  <div
                    key={skill.id}
                    className={`skill-tile ${
                      cat.tileLayout === 'tiles-stack' && activeFilter === 'all'
                        ? 'skill-tile-row'
                        : ''
                    }`}
                    style={{ '--tech-color': skill.color }}
                  >
                    <div className="skill-tile-icon">
                      <TechIcon id={skill.id} />
                    </div>
                    <div className="skill-tile-info">
                      <span className="skill-tile-name">{skill.name}</span>
                      <span className="skill-tile-role">{skill.role}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
