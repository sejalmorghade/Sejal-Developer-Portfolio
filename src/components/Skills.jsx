import React from 'react';
import { motion } from 'framer-motion';
import {
  Braces,
  Cloud,
  Code2,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Layers,
  LayoutTemplate,
  Palette,
  Send,
  Server,
  SquareCode,
  Table2,
  Terminal,
} from 'lucide-react';
import { skillGroups } from '../data/portfolioData';
import EditorialHeading from './EditorialHeading';
import '../styles/Skills.css';

const iconMap = {
  code: Code2,
  palette: Palette,
  braces: Braces,
  layers: Layers,
  layout: LayoutTemplate,
  server: Server,
  terminal: Terminal,
  fileCode: FileCode2,
  database: Database,
  table: Table2,
  gitBranch: GitBranch,
  github: Github,
  codeSquare: SquareCode,
  send: Send,
  cloud: Cloud,
};

const easeEditorial = [0.16, 1, 0.3, 1];

export default function Skills() {
  return (
    <section id="skills" className="editorial-section skills" aria-labelledby="skills-heading">
      <div className="editorial-container">
        <div className="skills__top">
          <div>
            <p className="eyebrow" style={{ marginBottom: '1.1rem' }}>
              <span className="eyebrow__line" aria-hidden="true" />
              02 &mdash; Technical Toolkit
            </p>
            <EditorialHeading
              as="h2"
              text="Tools behind the work"
              accentWord="behind"
              className="skills__title"
            />
          </div>
          <p className="skills__note">
            An editorial breakdown of the frontend, backend, database, and tooling technologies
            used across my projects.
          </p>
        </div>

        <div className="skills__canvas">
          {skillGroups.map((group, groupIndex) => (
            <motion.article
              key={group.id}
              className={`skill-cluster skill-cluster--${group.id}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.78,
                delay: groupIndex * 0.08,
                ease: easeEditorial,
              }}
            >
              <div className="skill-cluster__head">
                <h3 className="skill-cluster__title">{group.title}</h3>
                <span className="skill-cluster__num" aria-hidden="true">
                  {group.index}
                </span>
              </div>

              <ul className="skill-cluster__list">
                {group.skills.map((skill, idx) => {
                  const Icon = iconMap[skill.icon] || Code2;
                  return (
                    <motion.li
                      key={skill.name}
                      className="skill-pill"
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.5,
                        delay: groupIndex * 0.06 + idx * 0.04,
                        ease: easeEditorial,
                      }}
                    >
                      <Icon size={15} strokeWidth={1.65} aria-hidden="true" />
                      <span>{skill.name}</span>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
