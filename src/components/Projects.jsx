import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Image } from 'lucide-react';
import { archiveProjects, featuredProjects } from '../data/portfolioData';
import EditorialHeading from './EditorialHeading';
import '../styles/Projects.css';

const easeEditorial = [0.16, 1, 0.3, 1];

export default function Projects() {
  return (
    <section
      id="projects"
      className="editorial-section projects"
      aria-labelledby="projects-heading"
    >
      <div className="editorial-container">
        <div className="projects__intro">
          <div>
            <p className="eyebrow" style={{ marginBottom: '1.1rem' }}>
              <span className="eyebrow__line" aria-hidden="true" />
              03 &mdash; Selected Work
            </p>
            <EditorialHeading
              as="h2"
              text="Projects built with intent"
              accentWord="intent"
              className="projects__title"
            />
          </div>

          <span className="projects__count-note" aria-hidden="true">
            0{featuredProjects.length} Featured
          </span>
        </div>

        <div className="projects__list">
          {featuredProjects.map((project, index) => {
            const isAlt = index % 2 === 1;
            const isProgress = project.status.toLowerCase().includes('progress');

            return (
              <motion.article
                key={project.number}
                className={`project-slide ${isAlt ? 'project-slide--alt' : ''}`}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: 0.05,
                  ease: easeEditorial,
                }}
              >
                <div className="project-slide__media">
                  <div className="project-slide__frame">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`${project.title} actual screenshot`}
                        className="project-slide__img"
                        loading="lazy"
                      />
                    ) : (
                      <div
                        className={`project-poster project-poster--${project.variant}`}
                        role="img"
                        aria-label={project.placeholderHint}
                      >
                        <span className="project-poster__ghost" aria-hidden="true">
                          {project.number}
                        </span>

                        <div className="project-poster__top">
                          <span>{project.shortTag}</span>
                          <span>{project.status}</span>
                        </div>

                        <div className="project-poster__mid">
                          <h4 className="project-poster__title">{project.title}</h4>
                          {project.variant === 'visualizer' && (
                            <div className="project-poster__swatches" aria-hidden="true">
                              <span
                                className="project-poster__swatch"
                                style={{ backgroundColor: '#F3ECE1' }}
                              />
                              <span
                                className="project-poster__swatch"
                                style={{ backgroundColor: '#D9C5AB' }}
                              />
                              <span
                                className="project-poster__swatch"
                                style={{ backgroundColor: '#A59D93' }}
                              />
                              <span
                                className="project-poster__swatch"
                                style={{ backgroundColor: '#191918' }}
                              />
                            </div>
                          )}
                        </div>

                        <span className="project-poster__bottom">
                          <Image size={12} strokeWidth={1.65} aria-hidden="true" />
                          {project.placeholderHint}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="project-slide__content">
                  <div className="project-slide__meta">
                    <span className="project-slide__num">{project.number}</span>
                    <span
                      className={`project-slide__status ${
                        isProgress
                          ? 'project-slide__status--progress'
                          : 'project-slide__status--done'
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <h3 className="project-slide__title">{project.title}</h3>
                  <p className="project-slide__desc">{project.description}</p>

                  <ul className="project-slide__tech" aria-label="Technologies">
                    {project.tech.map((t) => (
                      <li key={t} className="project-slide__tech-item">
                        {t}
                      </li>
                    ))}
                  </ul>

                  <div className="project-slide__actions">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="action-btn action-btn--primary"
                      >
                        Live Demo
                        <ArrowUpRight size={15} strokeWidth={1.85} aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="editable-note">[Add Live Demo URL]</span>
                    )}

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="action-btn action-btn--link"
                      >
                        <Github size={15} strokeWidth={1.75} aria-hidden="true" />
                        Source Code
                      </a>
                    ) : (
                      <span className="editable-note">[Add GitHub URL]</span>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Preserved Earlier Work Ledger */}
        <div className="archive">
          <div className="archive__head">
            <h3 className="archive__title">Archive &amp; Earlier Builds</h3>
            <span className="archive__sub">Preserved Projects</span>
          </div>

          <div>
            {archiveProjects.map((item) => (
              <div key={item.title} className="archive__row">
                <span className="archive__name">{item.title}</span>
                <span className="archive__cat">{item.category}</span>
                <span className="archive__tech">{item.tech}</span>
                <div className="archive__links">
                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="archive__link"
                    >
                      Live
                      <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
                    </a>
                  )}
                  {item.githubUrl && (
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="archive__link"
                    >
                      <Github size={13} strokeWidth={1.75} aria-hidden="true" />
                      Repo
                    </a>
                  )}
                  {!item.liveUrl && !item.githubUrl && (
                    <span className="editable-note">[Add links]</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
