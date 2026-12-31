import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * Reusable scroll-reveal wrapper with subtle 3D entrance tilt and depth.
 * Respects reducedMotion to keep animations accessible and smooth on mobile.
 */
export function SectionReveal({ children, className = '', delay = 0, reducedMotion = false }) {
  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 36, rotateX: 6, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ transformPerspective: 1100 }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Subtle parallax section header that responds gently to scroll depth.
 */
export function ParallaxSectionHeader({ eyebrow, title, subtitle, reducedMotion = false, align = 'left' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [18, -18]);

  return (
    <motion.header
      ref={ref}
      style={{ y }}
      className={`section-header ${align === 'center' ? 'section-header--center' : ''}`}
    >
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </motion.header>
  );
}

/**
 * Interactive 3D perspective card that tilts toward the pointer on desktop
 * and stays flat & fast on touch/mobile devices.
 */
export function TiltCard({ children, className = '', disabled = false }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (disabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    cardRef.current.style.transform = `perspective(1000px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-4px)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <div
      ref={cardRef}
      className={`tilt-card ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
}
