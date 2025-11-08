import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const About = () => {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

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
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <section id="about" className="section about">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          About Me
        </motion.h2>
        <motion.div
          ref={ref}
          className="about-content"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.div className="about-text" variants={itemVariants}>
            <p>
             I’m a full-stack developer who enjoys building modern web applications using React and Python/Django. I love turning ideas into clean, functional interfaces while also crafting strong backend logic. I’ve worked on projects like an E-commerce platform and a real-time chat application, which strengthened my problem-solving skills. I’m always exploring new tools, improving my code, and learning better ways to build scalable applications. My goal is to create digital experiences that are fast, reliable, and genuinely useful for users.
            </p>
            <div className="about-stats">
              <div className="stat">
                <h3>3</h3>
                <p>Projects Completed</p>
              </div>
              <div className="stat">
                <h3>Final Year </h3>
                <p>Student</p>
              </div>
              <div className="stat">
                <h3>Learning</h3>
                <p>EveryDay</p>
              </div>
            </div>
          </motion.div>
          <motion.div className="about-image" variants={itemVariants}>
            <div className="image-placeholder">
              <motion.div
                className="floating-element"
                animate={{
                  y: [0, -20, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                💻
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;