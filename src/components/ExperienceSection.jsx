import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { experiences } from '../data/portfolioData';
import { ParallaxSectionHeader, TiltCard } from './MotionPrimitives';

export default function ExperienceSection({ isMobile, reducedMotion }) {
  return (
    <section id="experience" className="section section-white" aria-labelledby="experience-heading">
      <div className="container">
        <ParallaxSectionHeader
          eyebrow="Experience"
          title="Career Timeline"
          subtitle="Over 3 years of specialized admission counseling backed by structured operational coordination."
          reducedMotion={reducedMotion}
        />
        <h2 id="experience-heading" className="sr-only">
          Work Experience
        </h2>

        <div className="timeline-wrapper">
          <div className="timeline-spine" aria-hidden="true" />

          {experiences.map((item, idx) => (
            <motion.article
              key={item.id}
              className="timeline-item"
              initial={reducedMotion ? false : { opacity: 0, x: -24, rotateY: -5 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ transformPerspective: 1000 }}
            >
              <div className="timeline-node" aria-hidden="true">
                <Briefcase size={16} />
              </div>

              <TiltCard className="timeline-card" disabled={isMobile || reducedMotion}>
                <div className="timeline-card-head">
                  <div>
                    <span className="timeline-badge">{item.badge}</span>
                    <h3 className="timeline-role">
                      {item.role} <span className="timeline-divider">|</span>{' '}
                      <span className="timeline-company">{item.company}</span>
                    </h3>
                  </div>
                  <div className="timeline-period">
                    <Calendar size={15} aria-hidden="true" />
                    <span>{item.period}</span>
                  </div>
                </div>

                <ul className="timeline-points">
                  {item.points.map((pt) => (
                    <li key={pt}>
                      <CheckCircle2 size={17} className="point-icon" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
