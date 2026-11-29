import React, { useEffect, useState, useRef } from 'react';
import './Skills.css';

const SKILL_CATEGORIES = [
  {
    category: 'Programming Languages',
    icon: '💻',
    skills: [
      { name: 'Python', icon: '🐍', desc: 'General-purpose programming' },
      { name: 'C',      icon: '⚙️', desc: 'Systems & procedural programming' },
    ],
  },
  {
    category: 'Web Technologies',
    icon: '🌐',
    skills: [
      { name: 'HTML',       icon: '📄', desc: 'Semantic markup & structure' },
      { name: 'CSS',        icon: '🎨', desc: 'Styling, layouts & responsive design' },
      { name: 'JavaScript', icon: '⚡', desc: 'Dynamic & interactive web pages' },
    ],
  },
  {
    category: 'Databases',
    icon: '🗄️',
    skills: [
      { name: 'SQL',     icon: '🗃️', desc: 'Relational databases & queries' },
      { name: 'MongoDB', icon: '🍃', desc: 'NoSQL document database' },
    ],
  },
  {
    category: 'Tools & Platforms',
    icon: '🛠️',
    skills: [
      { name: 'Git',    icon: '🔀', desc: 'Version control & branching' },
      { name: 'GitHub', icon: '🐙', desc: 'Repository hosting & collaboration' },
      { name: 'VS Code',icon: '💎', desc: 'Code editor & development environment' },
    ],
  },
];

const Skills = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Scroll reveal for all .reveal elements
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="section skills-section" ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className="section-header reveal">
          <span className="section-tag">My Technical Arsenal</span>
          <h2 className="section-title">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="section-subtitle">
            Technologies I work with to build practical web applications
          </p>
        </div>

        {/* Categories */}
        <div className={`skills-categories ${visible ? 'visible' : ''}`}>
          {SKILL_CATEGORIES.map((cat, ci) => (
            <div key={ci} className={`skill-category reveal delay-${(ci + 1) * 100}`}>
              <div className="skill-category-header">
                <span className="skill-category-icon">{cat.icon}</span>
                <h3 className="skill-category-name">{cat.category}</h3>
              </div>
              <div className="skill-cards-row">
                {cat.skills.map((skill, si) => (
                  <div key={si} className="glass-card skill-card">
                    <div className="skill-card-icon">{skill.icon}</div>
                    <div className="skill-card-name">{skill.name}</div>
                    <div className="skill-card-desc">{skill.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Also familiar with – project stack */}
        <div className="skills-also reveal delay-400">
          <p className="skills-also-label">Also used in projects:</p>
          <div className="skills-also-tags">
            {['React.js', 'Node.js', 'Express.js'].map((t, i) => (
              <span key={i} className="also-tag">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
