import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Projects = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const projects = [
    {
      title: 'E-Commerce Website',
      description: 'A fully functional e-commerce platform with user login, product listing, cart, checkout, and order management. Designed to deliver a smooth shopping experience with secure authentication and clean UI flow.',
      tech: ['Python', 'Django', 'HTML', 'CSS', 'JavaScript', 'SQLite'],
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=250&fit=crop',
      liveDemo: '#',
      sourceCode: 'https://github.com/yourusername/ecommerce-project'
    },
    {
      title: 'Real-Time Chat Application',
      description: 'A real-time one-to-one and group chat system with WebSockets, live messaging, and user connection requests. Built to support fast communication with an interface similar to modern chat apps.',
      tech: ['Python', 'Django Channels', 'WebSockets', 'HTML', 'CSS', 'JavaScript'],
      image: 'https://images.unsplash.com/photo-1587560699334-cc4ff634909a?w=400&h=250&fit=crop',
      liveDemo: '#',
      sourceCode: 'https://github.com/yourusername/chat-app'
    },
    {
      title: 'Portfolio Website (React)',
      description: 'A responsive personal portfolio showcasing my skills, projects, and experience with clean navigation. Created to provide a modern and interactive frontend experience.',
      tech: ['React', 'JSX', 'CSS', 'React Router', 'Vite'],
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop',
      liveDemo: '#',
      sourceCode: 'https://github.com/yourusername/portfolio-website'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          My Projects
        </motion.h2>
        <motion.div
          ref={ref}
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              className="project-card"
              variants={itemVariants}
              whileHover={{ y: -10 }}
            >
              <div className="project-image">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="project-img"
                />
                <div className="project-overlay">
                  <div className="project-links">
                    <a 
                      href={project.liveDemo} 
                      className="project-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="fas fa-external-link-alt"></i>
                      Live Demo
                    </a>
                    <a 
                      href={project.sourceCode} 
                      className="project-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="fab fa-github"></i>
                      Source Code
                    </a>
                  </div>
                </div>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.tech.map(tech => (
                    <span key={tech} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <div className="project-actions">
                  <a 
                    href={project.liveDemo} 
                    className="btn btn-outline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fas fa-external-link-alt"></i>
                    View Demo
                  </a>
                  <a 
                    href={project.sourceCode} 
                    className="btn btn-primary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fab fa-github"></i>
                    GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;