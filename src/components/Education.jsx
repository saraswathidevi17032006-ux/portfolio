import React, { useEffect } from 'react';
import { GraduationCap, BookOpen, Award } from 'lucide-react';
import './Education.css';

const EDUCATION = [
  {
    id: 1,
    icon: <GraduationCap size={22} />,
    degree: 'Bachelor of Technology – Information Technology',
    school: 'CMS College of Engineering and Technology',
    board: 'Anna University',
    year: '2024 – 2028 (Pursuing)',
    score: null,
    status: 'current',
    color: '#7c5cfc',
  },
  {
    id: 2,
    icon: <BookOpen size={22} />,
    degree: 'Higher Secondary Certificate (HSC)',
    school: 'KLSS Higher Secondary School',
    board: 'State Board',
    year: 'Completed',
    score: '70%',
    status: 'done',
    color: '#a78bfa',
  },
  {
    id: 3,
    icon: <Award size={22} />,
    degree: 'Secondary School Leaving Certificate (SSLC)',
    school: 'ALV Higher Secondary School',
    board: 'State Board',
    year: 'Completed',
    score: '70%',
    status: 'done',
    color: '#c4b5fd',
  },
];

const Education = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="education" className="section education-section">
      <div className="container">
        {/* Header */}
        <div className="section-header reveal">
          <span className="section-tag">Academic Background</span>
          <h2 className="section-title">
            My <span className="gradient-text">Education</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="edu-timeline">
          {EDUCATION.map((item, i) => (
            <div
              key={item.id}
              className={`edu-item reveal delay-${(i + 1) * 100}`}
            >
              {/* Timeline line + dot */}
              <div className="edu-line-col">
                <div
                  className="edu-dot"
                  style={{ background: item.color, boxShadow: `0 0 20px ${item.color}50` }}
                >
                  <span style={{ color: '#fff' }}>{item.icon}</span>
                </div>
                {i < EDUCATION.length - 1 && <div className="edu-line" />}
              </div>

              {/* Card */}
              <div className={`glass-card edu-card ${item.status === 'current' ? 'current' : ''}`}>
                {item.status === 'current' && (
                  <div className="edu-current-badge">
                    <span className="edu-current-dot" /> Currently Pursuing
                  </div>
                )}

                <div className="edu-card-header">
                  <div>
                    <h3 className="edu-degree">{item.degree}</h3>
                    <p className="edu-school">{item.school}</p>
                    <p className="edu-board">{item.board}</p>
                  </div>
                </div>

                <div className="edu-card-footer">
                  <span className="edu-year">{item.year}</span>
                  {item.score && (
                    <span className="edu-score" style={{ color: item.color }}>
                      {item.score}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
