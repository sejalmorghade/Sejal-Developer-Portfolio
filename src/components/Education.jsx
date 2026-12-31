import React from 'react';
import { motion } from 'framer-motion';
import { education } from '../data/portfolioData';
import EditorialHeading from './EditorialHeading';
import '../styles/Education.css';

export default function Education() {
  return (
    <section
      id="education"
      className="editorial-section education"
      aria-labelledby="education-heading"
    >
      <div className="editorial-container education__grid">
        <div>
          <p className="eyebrow" style={{ marginBottom: '1.1rem' }}>
            <span className="eyebrow__line" aria-hidden="true" />
            05 &mdash; Education
          </p>
          <EditorialHeading
            as="h2"
            text="Academic foundation"
            accentWord="foundation"
            className="education__title"
          />
        </div>

        <motion.article
          className="education__detail"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <h3 className="education__degree">
              {education.degree} {education.field}
            </h3>
            <p className="education__field">Bachelor of Technology</p>
            <p className="education__institution">{education.institution}</p>
          </div>
          <span className="education__years">{education.years}</span>
        </motion.article>
      </div>
    </section>
  );
}
