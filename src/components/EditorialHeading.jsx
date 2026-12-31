import React from 'react';
import { motion } from 'framer-motion';

/**
 * Word-by-word animated editorial heading reveal using Framer Motion.
 * Respects reduced motion via MotionConfig.
 */
export default function EditorialHeading({
  as = 'h2',
  text,
  accentWord,
  className = '',
  delay = 0,
}) {
  const Tag = motion[as] || motion.h2;
  const words = text.split(' ');

  return (
    <Tag
      className={`editorial-heading ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((word, index) => {
        const isAccent =
          accentWord && word.toLowerCase().includes(accentWord.toLowerCase());
        return (
          <span
            key={`${word}-${index}`}
            style={{
              display: 'inline-block',
              overflow: 'hidden',
              marginRight: '0.28em',
              verticalAlign: 'top',
            }}
            aria-hidden="true"
          >
            <motion.span
              style={{ display: 'inline-block' }}
              variants={{
                hidden: { y: '108%', opacity: 0 },
                visible: {
                  y: '0%',
                  opacity: 1,
                  transition: {
                    duration: 0.72,
                    ease: [0.16, 1, 0.3, 1],
                  },
                },
              }}
            >
              {isAccent ? <em>{word}</em> : word}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}
