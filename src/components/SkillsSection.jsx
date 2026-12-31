import React from 'react';
import {
  Compass,
  ClipboardCheck,
  CreditCard,
  TrendingUp,
  Database,
  MessageSquare,
} from 'lucide-react';
import { skills } from '../data/portfolioData';
import { ParallaxSectionHeader, SectionReveal, TiltCard } from './MotionPrimitives';

const SKILL_ICONS = {
  counseling: Compass,
  'admission-process': ClipboardCheck,
  'loan-emi': CreditCard,
  'lead-nurturing': TrendingUp,
  leadsquared: Database,
  languages: MessageSquare,
};

export default function SkillsSection({ isMobile, reducedMotion }) {
  return (
    <section id="skills" className="section section-light" aria-labelledby="skills-heading">
      <div className="container">
        <ParallaxSectionHeader
          eyebrow="Skills"
          title="Core Counseling & Enrollment Strengths"
          reducedMotion={reducedMotion}
        />
        <h2 id="skills-heading" className="sr-only">
          Skills
        </h2>

        <div className="skills-grid">
          {skills.map((skill, idx) => {
            const Icon = SKILL_ICONS[skill.id] ?? Compass;
            return (
              <SectionReveal key={skill.id} delay={idx * 0.06} reducedMotion={reducedMotion}>
                <TiltCard className="skill-card" disabled={isMobile || reducedMotion}>
                  <div className="skill-icon-box" aria-hidden="true">
                    <Icon size={22} />
                  </div>
                  <div>
                    <span className="skill-category">{skill.category}</span>
                    <h3 className="skill-title">{skill.title}</h3>
                  </div>
                </TiltCard>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
