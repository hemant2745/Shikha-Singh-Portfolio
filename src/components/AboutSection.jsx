import React from 'react';
import { Award, Languages, Users } from 'lucide-react';
import { profile } from '../data/portfolioData';
import { ParallaxSectionHeader, SectionReveal, TiltCard } from './MotionPrimitives';

export default function AboutSection({ isMobile, reducedMotion }) {
  return (
    <section id="about" className="section section-light" aria-labelledby="about-heading">
      <div className="container">
        <ParallaxSectionHeader
          eyebrow="About"
          title="Student-First Online Degree Counseling"
          reducedMotion={reducedMotion}
        />

        <div className="about-grid">
          <SectionReveal reducedMotion={reducedMotion}>
            <TiltCard className="about-main-card" disabled={isMobile || reducedMotion}>
              <h2 id="about-heading" className="sr-only">
                About Shikha Singh
              </h2>
              <p className="about-lead">{profile.about}</p>

              <div className="about-badge-row">
                <span className="pill-badge">
                  <Languages size={16} aria-hidden="true" />
                  <span>Fluent in Hindi &amp; English</span>
                </span>
                <span className="pill-badge">
                  <Users size={16} aria-hidden="true" />
                  <span>300+ Online University Enrollments</span>
                </span>
                <span className="pill-badge">
                  <Award size={16} aria-hidden="true" />
                  <span>Consistent Target Achiever</span>
                </span>
              </div>
            </TiltCard>
          </SectionReveal>

          <SectionReveal delay={0.1} reducedMotion={reducedMotion}>
            <div className="about-pillars">
              <TiltCard className="pillar-card" disabled={isMobile || reducedMotion}>
                <h3>Program Matching</h3>
                <p>
                  Aligning each student&apos;s academic background, career goals, and budget with the right online degree.
                </p>
              </TiltCard>

              <TiltCard className="pillar-card" disabled={isMobile || reducedMotion}>
                <h3>End-to-End Admissions</h3>
                <p>
                  Guiding applicants smoothly through eligibility verification, documentation, and final enrollment.
                </p>
              </TiltCard>

              <TiltCard className="pillar-card" disabled={isMobile || reducedMotion}>
                <h3>EMI &amp; Loan Advisory</h3>
                <p>
                  Making higher education accessible via trusted EMI and education loan partners.
                </p>
              </TiltCard>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
