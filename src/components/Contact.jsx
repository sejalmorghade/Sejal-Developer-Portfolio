import React from 'react';
import { ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/portfolioData';
import EditorialHeading from './EditorialHeading';
import '../styles/Contact.css';

export default function Contact({ onResumeClick }) {
  const hasEmail = Boolean(profile.email);
  const hasLinkedIn = Boolean(profile.linkedin);

  const handleResume = (e) => {
    if (!profile.resumeUrl) {
      e.preventDefault();
      onResumeClick();
    }
  };

  return (
    <section
      id="contact"
      className="editorial-section contact"
      aria-labelledby="contact-heading"
    >
      <span className="contact__ghost" aria-hidden="true">
        Hello
      </span>

      <div className="editorial-container contact__inner">
        <p className="eyebrow">
          <span className="eyebrow__line" aria-hidden="true" />
          06 &mdash; Let&apos;s Connect
        </p>

        <EditorialHeading
          as="h2"
          text="Let's Build Something Together"
          accentWord="Together"
          className="contact__heading"
        />

        <div className="contact__bottom">
          <div className="contact__actions">
            <a
              href={hasEmail ? `mailto:${profile.email}` : '#contact'}
              className="action-btn action-btn--primary"
            >
              <Mail size={15} strokeWidth={1.85} aria-hidden="true" />
              {hasEmail ? 'Send an Email' : 'Email Me'}
              <ArrowUpRight size={14} strokeWidth={1.85} aria-hidden="true" />
            </a>

            <a
              href={profile.resumeUrl || '#contact'}
              download={Boolean(profile.resumeUrl)}
              className="action-btn action-btn--ghost"
              onClick={handleResume}
            >
              <Download size={14} strokeWidth={1.85} aria-hidden="true" />
              Download Resume
            </a>
          </div>

          <div className="contact__socials" aria-label="Social links">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact__social-link"
            >
              <Github size={16} strokeWidth={1.75} aria-hidden="true" />
              GitHub
            </a>
            <a
              href={hasLinkedIn ? profile.linkedin : '#contact'}
              target={hasLinkedIn ? '_blank' : undefined}
              rel={hasLinkedIn ? 'noopener noreferrer' : undefined}
              className="contact__social-link"
            >
              <Linkedin size={16} strokeWidth={1.75} aria-hidden="true" />
              LinkedIn
            </a>
          </div>
        </div>

        {(!hasEmail || !hasLinkedIn) && (
          <div className="contact__placeholder-row">
            {!hasEmail && (
              <span>
                Email: <span className="editable-note">{profile.emailPlaceholder}</span>
              </span>
            )}
            {!hasLinkedIn && (
              <span>
                LinkedIn: <span className="editable-note">{profile.linkedinPlaceholder}</span>
              </span>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
