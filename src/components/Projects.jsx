import React, { useEffect } from 'react';
import { ExternalLink, Github, Wrench, CheckSquare, Utensils } from 'lucide-react';
import './Projects.css';

const PROJECTS = [
  {
    id: 1,
    title: 'Smart Fix',
    subtitle: 'Maintenance Management System',
    icon: <Wrench size={28} />,
    image: '/assets/smartfix.png',
    description:
      'A web application to report and manage maintenance issues. Features user registration, login, and a dashboard for tracking and resolving maintenance requests. Data is stored and managed using MongoDB.',
    highlights: [
      'User registration & login system',
      'Issue reporting & tracking dashboard',
      'MongoDB database integration',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/saraswathidevi17032006-ux',
    demo: 'https://smat-fix.vercel.app/',
    featured: true,
    color: '#7c5cfc',
  },
  {
    id: 2,
    title: 'To-Do List Website',
    subtitle: 'Task Management Application',
    icon: <CheckSquare size={28} />,
    image: '/assets/todo-list.png',
    description:
      'A website to manage and organize daily tasks efficiently. Users can add new tasks, view existing ones, update task details, and delete completed tasks — a complete CRUD task manager.',
    highlights: [
      'Add, view, update & delete tasks',
      'Clean and intuitive interface',
      'Persistent task management',
    ],
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/saraswathidevi17032006-ux/Todo_list.git',
    demo: 'https://todo-list-brown-kappa-uowj58lyff.vercel.app/',
    featured: false,
    color: '#a78bfa',
  },
  {
    id: 3,
    title: 'Food Delivery Website',
    subtitle: 'Restaurant & Food Ordering UI',
    icon: <Utensils size={28} />,
    image: '/assets/fooddelivery.png',
    description:
      'A food delivery website with an attractive and user-friendly interface. Features well-designed food listing sections, easy category navigation, and a smooth browsing experience for ordering food online.',
    highlights: [
      'Attractive food listing UI',
      'Category navigation & browsing',
      'Responsive design for all devices',
    ],
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/saraswathidevi17032006-ux',
    demo: 'https://food-website-zc5y.onrender.com/',
    featured: false,
    color: '#c4b5fd',
  },
];

const Projects = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        {/* Header */}
        <div className="section-header reveal">
          <span className="section-tag">My Work</span>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            Practical applications I've built to solve real-world problems
          </p>
        </div>

        {/* Grid */}
        <div className="projects-grid">
          {PROJECTS.map((project, i) => (
            <article
              key={project.id}
              className={`glass-card project-card reveal delay-${(i + 1) * 100}`}
              aria-label={project.title}
              style={{ '--card-accent': project.color }}
            >
              {/* Project Screenshot */}
              <div className="project-img-wrap">
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  className="project-img"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                {/* Fallback icon if image not found */}
                <div
                  className="project-img-fallback"
                  style={{ display: 'none', background: `${project.color}18` }}
                >
                  <span style={{ color: project.color, fontSize: '3rem' }}>{project.icon}</span>
                </div>
                {/* Demo overlay on hover */}
                <div className="project-img-overlay">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="overlay-demo-btn"
                    aria-label={`Open live demo of ${project.title}`}
                  >
                    <ExternalLink size={18} /> Live Preview
                  </a>
                </div>
              </div>

              {/* Card Header */}
              <div className="project-header">
                <div
                  className="project-icon-wrap"
                  style={{ background: `${project.color}18`, border: `1px solid ${project.color}30` }}
                >
                  <span style={{ color: project.color }}>{project.icon}</span>
                </div>
                <div className="project-num-badge">
                  {String(project.id).padStart(2, '0')}
                </div>
                {project.featured && (
                  <div className="project-featured-tag">Featured</div>
                )}
              </div>

              {/* Body */}
              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-subtitle-text">{project.subtitle}</p>
                <p className="project-desc">{project.description}</p>

                {/* Highlights */}
                <ul className="project-highlights">
                  {project.highlights.map((h, hi) => (
                    <li key={hi} className="project-highlight-item">
                      <span className="highlight-dot" style={{ background: project.color }} />
                      {h}
                    </li>
                  ))}
                </ul>

                {/* Tech Pills */}
                <div className="tech-pills">
                  {project.tech.map((t, idx) => (
                    <span key={idx} className="tech-pill">{t}</span>
                  ))}
                </div>

                {/* Actions */}
                <div className="project-actions">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                    id={`project-${project.id}-github`}
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <Github size={14} /> GitHub
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                    id={`project-${project.id}-demo`}
                    aria-label={`Live demo of ${project.title}`}
                  >
                    <ExternalLink size={14} /> Live Demo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
