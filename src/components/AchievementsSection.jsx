import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { Trophy, Target, IndianRupee, ShieldCheck } from 'lucide-react';
import { achievements } from '../data/portfolioData';
import { ParallaxSectionHeader, SectionReveal, TiltCard } from './MotionPrimitives';

const ICONS = {
  'students-enrolled': Trophy,
  'monthly-targets': Target,
  'monthly-incentive': IndianRupee,
  'zero-pip': ShieldCheck,
};

function AnimatedCounter({ value, prefix = '', suffix = '', reducedMotion }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(reducedMotion ? value : 0);

  useEffect(() => {
    if (!inView || reducedMotion) {
      if (reducedMotion) setDisplay(value);
      return;
    }

    if (value === 0) {
      setDisplay(0);
      return;
    }

    const duration = 1200;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, value, reducedMotion]);

  const formatted = display.toLocaleString('en-IN');

  return (
    <span ref={ref} className="achievement-number">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export default function AchievementsSection({ isMobile, reducedMotion }) {
  return (
    <section
      id="achievements"
      className="section section-navy"
      aria-labelledby="achievements-heading"
    >
      <div className="container">
        <ParallaxSectionHeader
          eyebrow="Achievements"
          title="Measurable Enrollment Impact"
          subtitle="Consistent results driven by empathy, structured follow-ups, and transparent student counseling."
          reducedMotion={reducedMotion}
          align="center"
        />
        <h2 id="achievements-heading" className="sr-only">
          Key Achievements
        </h2>

        <div className="achievements-grid">
          {achievements.map((item, idx) => {
            const Icon = ICONS[item.id] ?? Trophy;
            return (
              <SectionReveal key={item.id} delay={idx * 0.08} reducedMotion={reducedMotion}>
                <TiltCard className="achievement-card" disabled={isMobile || reducedMotion}>
                  <div className="achievement-icon-wrap" aria-hidden="true">
                    <Icon size={24} />
                  </div>

                  <div className="achievement-metric">
                    {item.isNumeric ? (
                      <AnimatedCounter
                        value={item.value}
                        prefix={item.prefix}
                        suffix={item.suffix}
                        reducedMotion={reducedMotion}
                      />
                    ) : (
                      <span className="achievement-number">{item.displayBadge}</span>
                    )}
                  </div>

                  <h3 className="achievement-label">{item.label}</h3>
                  <p className="achievement-desc">{item.description}</p>
                </TiltCard>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
