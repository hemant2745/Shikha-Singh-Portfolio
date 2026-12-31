import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, ArrowDownRight } from 'lucide-react';
import { WhatsAppLogo, LinkedInLogo } from './BrandIcons';
import { profile } from '../data/portfolioData';
import { SceneErrorBoundary } from './SceneErrorBoundary';
import { TiltCard } from './MotionPrimitives';

// Lazy-load Three.js scene so main text & CTA paint immediately on mobile
const HeroScene = lazy(() => import('./HeroScene'));

function HeroFallbackOrb() {
  return <div className="hero-orb-fallback" aria-hidden="true" />;
}

export default function HeroSection({ isMobile, reducedMotion, dpr }) {
  const heroRef = useRef(null);
  const [inView, setInView] = useState(true);
  const [load3D, setLoad3D] = useState(false);

  // Defer WebGL mount until browser is idle (or immediately after first paint)
  // and pause Three.js frameloop when hero scrolls out of view.
  useEffect(() => {
    const timer = window.setTimeout(() => setLoad3D(true), isMobile ? 250 : 80);

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    if (heroRef.current) observer.observe(heroRef.current);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [isMobile]);

  return (
    <section id="hero" ref={heroRef} className="hero-section" aria-label="Introduction">
      {/* Subtle 3D background atmosphere */}
      <div className="hero-bg-grid" aria-hidden="true" />

      <div className="container hero-grid">
        {/* Left column: Clear, scannable identity & primary CTAs */}
        <motion.div
          className="hero-copy"
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-pill">
            <MapPin size={15} aria-hidden="true" />
            <span>{profile.location}</span>
          </div>

          <h1 className="hero-name">{profile.name}</h1>
          <p className="hero-title">{profile.title}</p>
          <p className="hero-tagline">{profile.tagline}</p>

          <div className="hero-cta-row">
            <a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light btn-lg"
              aria-label="WhatsApp Me on +91 95995 86354 (opens in a new tab)"
            >
              <WhatsAppLogo size={20} />
              <span>WhatsApp Me</span>
            </a>

            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light btn-lg"
              aria-label="View LinkedIn profile of Shikha Singh (opens in a new tab)"
            >
              <LinkedInLogo size={20} />
              <span>View LinkedIn</span>
            </a>
          </div>

          <div className="hero-quick-stats" aria-label="Career highlights">
            <div className="hero-stat-chip">
              <strong>3+ Years</strong>
              <span>Counseling Experience</span>
            </div>
            <div className="hero-stat-chip">
              <strong>300+</strong>
              <span>Students Enrolled</span>
            </div>
            <div className="hero-stat-chip">
              <strong>Hindi &amp; English</strong>
              <span>Bilingual Guidance</span>
            </div>
          </div>
        </motion.div>

        {/* Right column: Floating 3D Orb + Floating Glass Identity Card */}
        <div className="hero-visual">
          <div className="hero-canvas-wrap" aria-hidden="true">
            {load3D ? (
              <SceneErrorBoundary fallback={<HeroFallbackOrb />}>
                <Suspense fallback={<HeroFallbackOrb />}>
                  <HeroScene
                    isMobile={isMobile}
                    reducedMotion={reducedMotion}
                    dpr={dpr}
                    isInView={inView}
                  />
                </Suspense>
              </SceneErrorBoundary>
            ) : (
              <HeroFallbackOrb />
            )}
          </div>

          <motion.div
            className="hero-glass-card-wrap"
            animate={
              reducedMotion
                ? undefined
                : {
                    y: [0, -10, 0],
                  }
            }
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <TiltCard className="hero-glass-card" disabled={isMobile || reducedMotion}>
              <div className="glass-card-top">
                <span className="glass-status-dot" aria-hidden="true" />
                <span>Online Degree Admissions</span>
              </div>
              <p className="glass-card-name">{profile.name}</p>
              <p className="glass-card-role">
                Admission Counselor &bull; Online Degree Enrollment Specialist
              </p>
              <p className="glass-card-note">
                Helping students match with UGC-approved online universities &amp; transparent EMI plans.
              </p>
              <a href="#experience" className="glass-card-link" aria-label="Explore Shikha Singh's experience">
                <span>Explore Experience</span>
                <ArrowDownRight size={16} aria-hidden="true" />
              </a>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
