// App.js
import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Code, Award, Brain, Coffee, Star, TrendingUp } from 'lucide-react';
import './App.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="app-container">
      <div className="content-wrapper">
        {/* Header */}
        <header className="header">
          <div>
            <h1 className="name-title">Joshua Marvin Tabania</h1>
            <p className="subtitle">3rd Year IT Student • Caraga State University</p>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="theme-toggle"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </header>

        {/* Hero Section */}
        <section className="section">
          <div className="hero-grid">
            <div>
              <h2 className="section-title">IT Portfolio & Learning Journey</h2>
              <p className="description">
                An aspiring IT professional currently pursuing my Bachelor's degree at Caraga State University. 
                I approach challenges with a unique perspective - treating myself as the baseline standard 
                to constantly measure and improve upon.
              </p>
              <div className="button-group">
                <a href="#projects" className="btn-primary">View Projects</a>
                <a href="#contact" className="btn-secondary">Contact Me</a>
              </div>
            </div>
            <div className="hero-cards">
              <div className="gradient-card">
                <div className="cards-grid">
                  <div className="feature-card">
                    <Award className="icon" />
                    <h3 className="feature-title">Growth Mindset</h3>
                    <p className="feature-desc">Starting as baseline to exceed expectations</p>
                  </div>
                  <div className="feature-card">
                    <Brain className="icon" />
                    <h3 className="feature-title">Independent</h3>
                    <p className="feature-desc">Self-driven but open to collaboration</p>
                  </div>
                  <div className="feature-card">
                    <TrendingUp className="icon" />
                    <h3 className="feature-title">Adaptable</h3>
                    <p className="feature-desc">Thrives on new challenges</p>
                  </div>
                  <div className="feature-card">
                    <Coffee className="icon" />
                    <h3 className="feature-title">Dynamic</h3>
                    <p className="feature-desc">Seeks variety in tasks</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="section">
          <h2 className="section-title center">My Learning Philosophy</h2>
          <div className="philosophy-grid">
            <div className="philosophy-card">
              <div className="icon-container blue">
                <Star className="icon" />
              </div>
              <h3 className="card-title">Self as Standard</h3>
              <p className="card-text">
                By considering myself as the baseline, I maintain humility while constantly striving 
                to surpass my previous achievements. This mindset keeps me grounded and motivated.
              </p>
            </div>
            <div className="philosophy-card">
              <div className="icon-container purple">
                <Brain className="icon" />
              </div>
              <h3 className="card-title">Independent Approach</h3>
              <p className="card-text">
                I prefer tackling problems independently first to develop deep understanding, 
                but remain open to seeking help when truly needed. This builds both technical 
                skills and problem-solving resilience.
              </p>
            </div>
            <div className="philosophy-card">
              <div className="icon-container green">
                <Coffee className="icon" />
              </div>
              <h3 className="card-title">Dynamic Learner</h3>
              <p className="card-text">
                Repetitive tasks challenge my engagement, so I seek varied approaches and 
                new technologies to keep learning exciting and effective.
              </p>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="section">
          <h2 className="section-title">Academic Projects</h2>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <ProjectCard key={index} project={project} />
            ))}
          </div>
        </section>

        {/* Skills Section */}
        <section className="section">
          <h2 className="section-title">Technical Skills</h2>
          <div className="skills-container">
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div key={index} className="skill-card">
                  <div className="skill-icon">
                    <Code className="icon" />
                  </div>
                  <h3 className="skill-name">{skill.name}</h3>
                  <p className="skill-level">{skill.level}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section">
          <h2 className="section-title">Connect With Me</h2>
          <div className="contact-card">
            <div className="contact-content">
              <h3 className="contact-title">Let's Collaborate!</h3>
              <p className="contact-text">
                While I often work independently, I value meaningful collaboration and 
                learning from others. Feel free to reach out for academic discussions 
                or project collaborations.
              </p>
              <div className="social-links">
                <a href="#" className="social-icon">
                  <Github className="icon" />
                </a>
                <a href="#" className="social-icon">
                  <Linkedin className="icon" />
                </a>
                <a href="mailto:joshua.tabania@carsu.edu.ph" className="social-icon">
                  ✉️
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="footer">
          <p>© {new Date().getFullYear()} Joshua Marvin Tabania - Caraga State University</p>
          <p className="footer-quote">"Starting from the baseline, aiming for the summit"</p>
        </footer>
      </div>
    </div>
  );
}

// Project Card Component
function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <div className="project-image">
        <div className="project-icon">
          <Code className="icon-large" />
        </div>
      </div>
      <div className="project-content">
        <div className="project-header">
          <h3 className="project-title">{project.title}</h3>
          <span className="project-category">{project.category}</span>
        </div>
        <p className="project-desc">{project.description}</p>
        <div className="tech-tags">
          {project.tech.map((tech, idx) => (
            <span key={idx} className="tech-tag">{tech}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

// Data
const projects = [
  {
    title: "University Management System",
    category: "Web Application",
    description: "A comprehensive system for managing student records, grades, and course materials.",
    tech: ["React", "Node.js", "MySQL", "Express"]
  },
  {
    title: "Library Database System",
    category: "Database",
    description: "Designed and implemented a relational database system for university library operations.",
    tech: ["SQL", "PHP", "HTML/CSS"]
  },
  {
    title: "Network Security Analyzer",
    category: "Networking",
    description: "A tool for analyzing network vulnerabilities and security protocols.",
    tech: ["Python", "Socket Programming", "Wireshark"]
  }
];

const skills = [
  { name: "Web Development", level: "Intermediate" },
  { name: "Database Management", level: "Intermediate" },
  { name: "Networking", level: "Basic" },
  { name: "UI/UX Design", level: "Basic" },
  { name: "React.js", level: "Learning" },
  { name: "Python", level: "Intermediate" },
  { name: "Java", level: "Basic" },
  { name: "Problem Solving", level: "Advanced" }
];

export default App;