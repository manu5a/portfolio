import { motion } from 'framer-motion';
import './App.css';

function App() {
  const skillsRow1 = [
    { name: 'React.js', icon: '⚛️' },
    { name: 'JavaScript', icon: '💛' },
    { name: 'HTML5', icon: '🟧' },
    { name: 'CSS3', icon: '🔷' },
  ];

  const skillsRow2 = [
    { name: 'Responsive Design', icon: '📱' },
    { name: 'Git & GitHub', icon: '🔀' },
    { name: 'Framer Motion', icon: '✨' },
    { name: 'REST APIs', icon: '🔌' },
  ];

  const skillsRow3 = [
    { name: 'VS Code', icon: '💻' },
    { name: 'Vite', icon: '⚡' },
    { name: 'npm', icon: '📦' },
    { name: 'Chrome DevTools', icon: '🔧' },
  ];

  const projects = [
    {
      id: 1,
      title: 'Job Application Tracker',
      description: 'A full-featured job tracking application built with React. Track applications, manage interviews, and monitor your job search progress with an intuitive dashboard.',
      tech: ['React.js', 'JavaScript', 'CSS3', 'LocalStorage'],
      features: [
        'CRUD functionality for job applications',
        'Real-time statistics dashboard',
        'Color-coded status badges',
        'Data persistence with LocalStorage',
        'Responsive design for all devices'
      ],
      github: '#',
      demo: '#',
      image: '🎯'
    },
    {
      id: 2,
      title: 'Movie Search Application',
      description: 'A responsive single-page application for searching and exploring movies. Integrates with OMDb API to fetch real-time movie data with smooth animations.',
      tech: ['React.js', 'REST API', 'JavaScript', 'CSS3'],
      features: [
        'Real-time movie search functionality',
        'OMDb API integration',
        'Responsive grid layout',
        'Loading states and error handling',
        'Clean and intuitive UI'
      ],
      github: '#',
      demo: '#',
      image: '🎬'
    },
    {
      id: 3,
      title: 'Professional Portfolio',
      description: 'A modern, animated portfolio website built with React and Framer Motion. Showcases projects, skills, and professional experience with smooth animations.',
      tech: ['React.js', 'Framer Motion', 'CSS3', 'JavaScript'],
      features: [
        'Smooth scroll animations',
        'Auto-scrolling skills carousel',
        'Responsive design',
        'Interactive project cards',
        'Optimized for performance'
      ],
      github: '#',
      demo: '#',
      image: '💼'
    }
  ];

  return (
    <div className="app">
      {/* Hero Section */}
      <section className="hero">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Hi, I'm <span className="highlight">Manoj Kumar</span>
          </motion.h1>
          
          <motion.h2 
            className="hero-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Frontend Developer
          </motion.h2>
          
          <motion.p 
            className="hero-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Building responsive, user-centric web applications with React.js
            <br />
            Based in Athlone, Ireland 🇮🇪
          </motion.p>
          
          <motion.div 
            className="hero-buttons"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn btn-secondary">Contact Me</a>
          </motion.div>
        </motion.div>
        
        <div className="hero-background">
          <div className="gradient-circle circle-1"></div>
          <div className="gradient-circle circle-2"></div>
          <div className="gradient-circle circle-3"></div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">About Me</h2>
            <div className="about-content">
              <div className="about-text">
                <p className="about-paragraph">
                  I'm a Frontend Developer with a passion for creating beautiful, 
                  functional web applications. Currently pursuing my MSc in Software 
                  Design with Artificial Intelligence at TUS, Athlone.
                </p>
                <p className="about-paragraph">
                  With hands-on experience in React.js, JavaScript, and modern CSS 
                  techniques, I specialize in building responsive, user-centric 
                  applications. I have professional experience from my time at 
                  Valuehub IT, where I worked on enterprise CRM systems and improved 
                  usability for 100+ users.
                </p>
                <p className="about-paragraph">
                  I'm passionate about learning new technologies, contributing to 
                  open-source projects, and staying updated with the latest industry 
                  trends. When I'm not coding, you'll find me exploring new web 
                  technologies or working on personal projects.
                </p>
              </div>
              
              <div className="about-stats">
                <motion.div 
                  className="stat-box"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <h3 className="stat-number">2+</h3>
                  <p className="stat-label">Years Experience</p>
                </motion.div>
                
                <motion.div 
                  className="stat-box"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <h3 className="stat-number">5+</h3>
                  <p className="stat-label">Projects Completed</p>
                </motion.div>
                
                <motion.div 
                  className="stat-box"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <h3 className="stat-number">100+</h3>
                  <p className="stat-label">Users Impacted</p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Skills & Technologies</h2>
            <p className="skills-subtitle">Technologies I work with</p>
          </motion.div>

          <div className="skills-rows">
            <div className="skills-scroll-container">
              <motion.div 
                className="skills-scroll"
                animate={{ x: [0, -800] }}
                transition={{ 
                  duration: 15, 
                  repeat: Infinity, 
                  ease: "linear" 
                }}
              >
                {[...skillsRow1, ...skillsRow1, ...skillsRow1].map((skill, index) => (
                  <div key={index} className="skill-item">
                    <span className="skill-icon">{skill.icon}</span>
                    <span className="skill-name">{skill.name}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            <div className="skills-scroll-container">
              <motion.div 
                className="skills-scroll"
                animate={{ x: [-800, 0] }}
                transition={{ 
                  duration: 15, 
                  repeat: Infinity, 
                  ease: "linear" 
                }}
              >
                {[...skillsRow2, ...skillsRow2, ...skillsRow2].map((skill, index) => (
                  <div key={index} className="skill-item">
                    <span className="skill-icon">{skill.icon}</span>
                    <span className="skill-name">{skill.name}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            <div className="skills-scroll-container">
              <motion.div 
                className="skills-scroll"
                animate={{ x: [0, -800] }}
                transition={{ 
                  duration: 15, 
                  repeat: Infinity, 
                  ease: "linear" 
                }}
              >
                {[...skillsRow3, ...skillsRow3, ...skillsRow3].map((skill, index) => (
                  <div key={index} className="skill-item">
                    <span className="skill-icon">{skill.icon}</span>
                    <span className="skill-name">{skill.name}</span>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Featured Projects</h2>
            <p className="projects-subtitle">
              Here are some of my recent projects showcasing my skills
            </p>
          </motion.div>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                className="project-card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <div className="project-image">
                  <span className="project-emoji">{project.image}</span>
                </div>
                
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  
                  <div className="project-tech">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="tech-tag">{tech}</span>
                    ))}
                  </div>

                  <div className="project-features">
                    <h4>Key Features:</h4>
                    <ul>
                      {project.features.map((feature, i) => (
                        <li key={i}>{feature}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="project-links">
                    <a href={project.github} className="project-btn btn-github">
                      <span>GitHub</span>
                    </a>
                    <a href={project.demo} className="project-btn btn-demo">
                      <span>Live Demo</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Get In Touch</h2>
            <p className="contact-subtitle">
              I'm currently looking for new opportunities. Let's connect!
            </p>
          </motion.div>

          <div className="contact-content">
            <motion.div 
              className="contact-info"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3>Contact Information</h3>
              
              <div className="info-item">
                <span className="info-icon">📧</span>
                <div>
                  <h4>Email</h4>
                  <a href="mailto:manojarigachetta@gmail.com">manojarigachetta@gmail.com</a>
                </div>
              </div>

              <div className="info-item">
                <span className="info-icon">📱</span>
                <div>
                  <h4>Phone</h4>
                  <a href="tel:+353899732634">+353 89 973 2634</a>
                </div>
              </div>

              <div className="info-item">
                <span className="info-icon">📍</span>
                <div>
                  <h4>Location</h4>
                  <p>Athlone, Ireland</p>
                </div>
              </div>

              <div className="info-item">
                <span className="info-icon">💼</span>
                <div>
                  <h4>LinkedIn</h4>
                  <a href="https://linkedin.com/in/manojarigachetta" target="_blank" rel="noopener noreferrer">
                    linkedin.com/in/manojarigachetta
                  </a>
                </div>
              </div>

              <div className="social-links">
                <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="social-btn">
                  GitHub
                </a>
                <a href="https://linkedin.com/in/manojarigachetta" target="_blank" rel="noopener noreferrer" className="social-btn">
                  LinkedIn
                </a>
              </div>
            </motion.div>

            <motion.form 
              className="contact-form"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              onSubmit={(e) => {
                e.preventDefault();
                alert('Form submitted! (In a real app, this would send an email)');
              }}
            >
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  placeholder="John Doe"
                  required 
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  placeholder="john@example.com"
                  required 
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  name="subject" 
                  placeholder="Job Opportunity"
                  required 
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows="5"
                  placeholder="Your message here..."
                  required
                ></textarea>
              </div>

              <motion.button 
                type="submit" 
                className="submit-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Send Message
              </motion.button>
            </motion.form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>© 2025 Manoj Kumar Arigachetta. Built with React & Framer Motion.</p>
          <p className="footer-note">Designed and developed with ❤️ in Ireland</p>
        </div>
      </footer>
    </div>
  );
}

export default App;