import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/haranyadatchanamoorthy',
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/haranya-d-01b005357/',
    },
   
    {
      name: 'LeetCode',
      url: 'https://leetcode.com/u/haranyadatchanamoorthy/',
    },
  ]

  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container">
        <div className="footer-content">
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Haranya Datchanamoorthy. All rights reserved.
          </motion.p>

          <motion.div
            className="social-links"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {socialLinks.map(({ name, url }) => (
              <motion.a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -2 }}
                whileTap={{ scale: 0.9 }}
              >
                {name}
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
