import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Skills = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const skills = [
    { name: 'Python', level: 90 },
    { name: 'Java', level: 85 },
    { name: 'C', level: 80 },
    { name: 'CSS', level: 95 },
    { name: 'Full Stack', level: 90 },
    { name: 'SQL', level: 70 }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1
    }
  };

  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">Skills & Technologies</h2>
        <p className="skills-description">Here are my technical skills and proficiency levels</p>

        <div className="skills-categories">
          <div className="skill-category">
            <h3><i className="fas fa-code"></i> Frontend</h3>
            <div className="skill-item">
              <div className="skill-header">
                <span className="skill-name">React</span>
                <span className="skill-percentage">90%</span>
              </div>
              <div className="skill-bar">
                <div className="skill-progress" style={{ width: '90%' }}></div>
              </div>
            </div>
            <div className="skill-item">
              <div className="skill-header">
                <span className="skill-name">JavaScript</span>
                <span className="skill-percentage">85%</span>
              </div>
              <div className="skill-bar">
                <div className="skill-progress" style={{ width: '85%' }}></div>
              </div>
            </div>
            {/* Add more skills */}
          </div>

          <div className="skill-category">
            <h3><i className="fas fa-server"></i> Backend</h3>
            <div className="skill-item">
              <div className="skill-header">
                <span className="skill-name">Python</span>
                <span className="skill-percentage">88%</span>
              </div>
              <div className="skill-bar">
                <div className="skill-progress" style={{ width: '88%' }}></div>
              </div>
            </div>
            <div className="skill-item">
              <div className="skill-header">
                <span className="skill-name">Django</span>
                <span className="skill-percentage">82%</span>
              </div>
              <div className="skill-bar">
                <div className="skill-progress" style={{ width: '82%' }}></div>
              </div>
            </div>
            {/* Add more skills */}
          </div>
        </div>

        <div className="tech-stack">
          <h3 className="section-title" style={{ fontSize: '2rem' }}>Tech Stack</h3>
          <div className="tech-grid">
            <div className="tech-item">
              <i className="fab fa-react tech-icon"></i>
              <span className="tech-name">React</span>
            </div>
            <div className="tech-item">
              <i className="fab fa-js tech-icon"></i>
              <span className="tech-name">JavaScript</span>
            </div>
            <div className="tech-item">
              <i className="fab fa-python tech-icon"></i>
              <span className="tech-name">Python</span>
            </div>
            {/* Add more tech items */}
          </div>
        </div>
      </div>
    </section>
    
  );
  
};


export default Skills;