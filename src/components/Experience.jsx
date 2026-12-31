import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { experiences } from '../data/portfolioData';
import EditorialHeading from './EditorialHeading';
import '../styles/Experience.css';

gsap.registerPlugin(ScrollTrigger);

const easeEditorial = [0.16, 1, 0.3, 1];

export default function Experience() {
  const timelineRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !progressRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.to(progressRef.current, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: timelineRef.current,
          start: 'top 72%',
          end: 'bottom 70%',
          scrub: 0.4,
        },
      });
    }, timelineRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      className="editorial-section experience"
      aria-labelledby="experience-heading"
    >
      <div className="editorial-container">
        <div className="experience__header">
          <div>
            <p className="eyebrow" style={{ marginBottom: '1.1rem' }}>
              <span className="eyebrow__line" aria-hidden="true" />
              04 &mdash; Experience
            </p>
            <EditorialHeading
              as="h2"
              text="Where experience took shape"
              accentWord="experience"
              className="experience__title"
            />
          </div>
          <p className="experience__intro">
            Hands-on internship roles across frontend and full stack web development.
          </p>
        </div>

        <div ref={timelineRef} className="timeline">
          <div className="timeline__track" aria-hidden="true" />
          <div ref={progressRef} className="timeline__progress" aria-hidden="true" />

          {experiences.map((item, idx) => (
            <motion.article
              key={item.organization}
              className="timeline__item"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: 0.72,
                delay: idx * 0.08,
                ease: easeEditorial,
              }}
            >
              <span className="timeline__node" aria-hidden="true" />
              <span className="timeline__num" aria-hidden="true">
                {item.index}
              </span>

              <div>
                <h3 className="timeline__org">{item.organization}</h3>
                <p className="timeline__role">
                  {item.role}
                  <span className="timeline__type">{item.type}</span>
                </p>
              </div>

              <span className="timeline__date">{item.duration}</span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
