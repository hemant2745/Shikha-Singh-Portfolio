import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, GraduationCap, MapPin } from 'lucide-react';
import { universities } from '../data/portfolioData';
import { ParallaxSectionHeader, SectionReveal } from './MotionPrimitives';

function UniversityLogoOrCard({ uni }) {
  const [imgError, setImgError] = useState(false);
  const [campusError, setCampusError] = useState(false);
  const hasLogo = Boolean(uni.logoPath) && !imgError;
  const hasCampus = Boolean(uni.campusImagePath) && !campusError;

  return (
    <div className="uni-card-inner">
      {hasCampus && (
        <div className="uni-campus-banner">
          <img
            src={uni.campusImagePath}
            alt={`${uni.name} campus`}
            loading="lazy"
            decoding="async"
            onError={() => setCampusError(true)}
          />
        </div>
      )}

      <div className={`uni-logo-stage ${uni.logoDarkBg ? 'uni-logo-stage--dark' : ''}`}>
        {hasLogo ? (
          <img
            src={uni.logoPath}
            alt={`${uni.name} official logo`}
            className="uni-logo-img"
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
          />
        ) : (
          <div
            className="uni-styled-fallback"
            style={{ '--uni-brand': uni.brandColor }}
            aria-label={`${uni.name} emblem`}
          >
            <GraduationCap size={28} aria-hidden="true" />
            <span>{uni.shortName}</span>
          </div>
        )}
      </div>

      <div className="uni-meta">
        <h3 className="uni-name">{uni.name}</h3>
        <p className="uni-location">
          <MapPin size={14} aria-hidden="true" />
          <span>{uni.location}</span>
        </p>
        <p className="uni-programs">{uni.programs}</p>
      </div>
    </div>
  );
}

export default function UniversitiesSection({ isMobile, reducedMotion }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(reducedMotion);
  const total = universities.length;

  useEffect(() => {
    if (reducedMotion) {
      setIsPaused(true);
    }
  }, [reducedMotion]);

  // Gentle auto-rotation for the 3D carousel unless paused
  useEffect(() => {
    if (isPaused) return undefined;
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3600);
    return () => window.clearInterval(interval);
  }, [isPaused, total]);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  // Scale 3D ring radius dynamically from university count so cards never overlap
  const cardWidth = isMobile ? 250 : 295;
  const angleStep = 360 / total;
  const radius = Math.max(
    isMobile ? 200 : 280,
    Math.round(cardWidth / 2 / Math.tan(Math.PI / total)) + (isMobile ? 22 : 34)
  );

  return (
    <section
      id="universities"
      className="section section-light"
      aria-labelledby="universities-heading"
    >
      <div className="container">
        <ParallaxSectionHeader
          eyebrow="Universities I Work With"
          title="Leading Online Degree Institutions"
          subtitle="Guiding students into recognized UGC-approved online degree programs across India's top universities."
          reducedMotion={reducedMotion}
          align="center"
        />
        <h2 id="universities-heading" className="sr-only">
          Universities I Work With
        </h2>

        <SectionReveal reducedMotion={reducedMotion}>
          <div
            className="carousel-3d-shell"
            role="region"
            aria-roledescription="carousel"
            aria-label="Partner universities 3D carousel"
          >
            <div className="carousel-3d-viewport">
              <div
                className="carousel-3d-ring"
                style={{
                  transform: `translateZ(-${radius}px) rotateY(${-activeIndex * angleStep}deg)`,
                }}
              >
                {universities.map((uni, idx) => {
                  const angle = idx * angleStep;
                  const isActive = idx === activeIndex;
                  const rawDist = Math.abs(idx - activeIndex);
                  const ringDist = Math.min(rawDist, total - rawDist);
                  const isNeighbor = ringDist === 1;
                  return (
                    <article
                      key={uni.id}
                      className={`carousel-3d-card ${isActive ? 'is-active' : isNeighbor ? 'is-neighbor' : 'is-distant'}`}
                      style={{
                        transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                      }}
                      aria-hidden={!isActive}
                    >
                      <UniversityLogoOrCard uni={uni} />
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Carousel Controls */}
            <div className="carousel-controls">
              <button
                type="button"
                className="carousel-btn"
                onClick={goPrev}
                aria-label="Previous university"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>

              <div className="carousel-dots" role="tablist" aria-label="Select university">
                {universities.map((uni, idx) => (
                  <button
                    key={uni.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`Show ${uni.name}`}
                    className={`carousel-dot ${idx === activeIndex ? 'is-active' : ''}`}
                    onClick={() => setActiveIndex(idx)}
                  />
                ))}
              </div>

              <button
                type="button"
                className="carousel-btn"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Resume 3D rotation' : 'Pause 3D rotation'}
              >
                {isPaused ? (
                  <Play size={17} aria-hidden="true" />
                ) : (
                  <Pause size={17} aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                className="carousel-btn"
                onClick={goNext}
                aria-label="Next university"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>

            {/* Accessible scannable quick list for screen readers & instant scanning */}
            <div className="uni-quick-strip" aria-label="All partner universities">
              {universities.map((uni, idx) => (
                <button
                  key={uni.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`uni-chip ${idx === activeIndex ? 'is-active' : ''}`}
                >
                  {uni.name}
                </button>
              ))}
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
