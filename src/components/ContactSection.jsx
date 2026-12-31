import React from 'react';
import { Mail, MapPin, FileDown, ExternalLink } from 'lucide-react';
import { WhatsAppLogo, LinkedInLogo } from './BrandIcons';
import { profile } from '../data/portfolioData';
import { ParallaxSectionHeader, SectionReveal, TiltCard } from './MotionPrimitives';

export default function ContactSection({ isMobile, reducedMotion }) {
  const isEmailPlaceholder = profile.email.includes('[ADD EMAIL HERE]');

  return (
    <section id="contact" className="section section-navy-soft" aria-labelledby="contact-heading">
      <div className="container">
        <ParallaxSectionHeader
          eyebrow="Contact"
          title="Connect With Shikha Singh"
          subtitle="Available for admission counseling collaborations, university enrollment partnerships, and career opportunities."
          reducedMotion={reducedMotion}
          align="center"
        />
        <h2 id="contact-heading" className="sr-only">
          Contact Information
        </h2>

        <SectionReveal reducedMotion={reducedMotion}>
          <TiltCard className="contact-panel" disabled={isMobile || reducedMotion}>
            <div className="contact-cards">
              {/* WhatsApp */}
              <div className="contact-item">
                <div className="contact-icon contact-icon--brand" aria-hidden="true">
                  <WhatsAppLogo size={26} />
                </div>
                <div className="contact-detail">
                  <span className="contact-label">WhatsApp</span>
                  <strong className="contact-value">{profile.whatsappNumber}</strong>
                </div>
                <a
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-navy btn-sm"
                  aria-label={`Chat on WhatsApp at ${profile.whatsappNumber} (opens in a new tab)`}
                >
                  <WhatsAppLogo size={16} />
                  <span>WhatsApp Me</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>

              {/* LinkedIn */}
              <div className="contact-item">
                <div className="contact-icon contact-icon--brand" aria-hidden="true">
                  <LinkedInLogo size={26} />
                </div>
                <div className="contact-detail">
                  <span className="contact-label">LinkedIn</span>
                  <strong className="contact-value">shikha-singh-76a2bb206</strong>
                </div>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-navy btn-sm"
                  aria-label="Open Shikha Singh's LinkedIn profile in a new tab"
                >
                  <LinkedInLogo size={16} />
                  <span>View LinkedIn</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>

              {/* Email - clearly marked for easy replacement */}
              <div className="contact-item">
                <div className="contact-icon" aria-hidden="true">
                  <Mail size={22} />
                </div>
                <div className="contact-detail">
                  <span className="contact-label">Email</span>
                  {isEmailPlaceholder ? (
                    <strong className="contact-value contact-email-placeholder">
                      {profile.email}
                    </strong>
                  ) : (
                    <a href={`mailto:${profile.email}`} className="contact-value contact-link">
                      {profile.email}
                    </a>
                  )}
                </div>
                {isEmailPlaceholder ? (
                  <span className="email-marker-badge" title="Update profile.email in src/data/portfolioData.js">
                    Update Email
                  </span>
                ) : (
                  <a
                    href={`mailto:${profile.email}`}
                    className="btn btn-navy btn-sm"
                    aria-label={`Send email to ${profile.email}`}
                  >
                    <span>Send Email</span>
                  </a>
                )}
              </div>

              {/* Location */}
              <div className="contact-item">
                <div className="contact-icon" aria-hidden="true">
                  <MapPin size={22} />
                </div>
                <div className="contact-detail">
                  <span className="contact-label">Location</span>
                  <strong className="contact-value">{profile.fullLocation}</strong>
                </div>
              </div>
            </div>

            {/* Resume Download CTA */}
            <div className="contact-resume-bar">
              <div>
                <h3>Looking for a detailed CV?</h3>
                <p>Download Shikha Singh&apos;s resume PDF with full enrollment counseling history.</p>
              </div>
              <a
                href={profile.resumePath}
                download="Shikha_Singh_Resume.pdf"
                className="btn btn-accent btn-lg"
                aria-label="Download Shikha Singh Resume PDF"
              >
                <FileDown size={20} aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </TiltCard>
        </SectionReveal>
      </div>
    </section>
  );
}
