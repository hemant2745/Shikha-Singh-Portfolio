import React from 'react';
import { GraduationCap } from 'lucide-react';
import { education } from '../data/portfolioData';
import { ParallaxSectionHeader, SectionReveal, TiltCard } from './MotionPrimitives';

export default function EducationSection({ isMobile, reducedMotion }) {
  return (
    <section id="education" className="section section-white" aria-labelledby="education-heading">
      <div className="container">
        <ParallaxSectionHeader
          eyebrow="Education"
          title="Academic Background"
          reducedMotion={reducedMotion}
        />
        <h2 id="education-heading" className="sr-only">
          Education
        </h2>

        <div className="education-grid">
          {education.map((edu, idx) => (
            <SectionReveal key={edu.id} delay={idx * 0.08} reducedMotion={reducedMotion}>
              <TiltCard className="education-card" disabled={isMobile || reducedMotion}>
                <div className="education-top">
                  <span className="education-level">{edu.level}</span>
                  <span className="education-score" aria-label={`Score ${edu.score}`}>
                    {edu.score}
                  </span>
                </div>
                <div className="education-body">
                  <div className="education-icon" aria-hidden="true">
                    <GraduationCap size={22} />
                  </div>
                  <div>
                    <h3 className="education-degree">{edu.degree}</h3>
                    <p className="education-institution">{edu.institution}</p>
                  </div>
                </div>
              </TiltCard>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
