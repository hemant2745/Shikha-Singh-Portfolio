import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Landmark } from 'lucide-react';
import { loanPartners } from '../data/portfolioData';
import { ParallaxSectionHeader, TiltCard } from './MotionPrimitives';

function PartnerLogo({ partner }) {
  const [imgError, setImgError] = useState(false);
  const hasLogo = Boolean(partner.logoPath) && !imgError;

  if (hasLogo) {
    return (
      <div className="partner-logo-box">
        <img
          src={partner.logoPath}
          alt={`${partner.name} official logo`}
          className="partner-logo-img"
          loading="lazy"
          decoding="async"
          onError={() => setImgError(true)}
        />
      </div>
    );
  }

  return (
    <div
      className="partner-styled-badge"
      style={{ '--partner-brand': partner.brandColor }}
      aria-label={`${partner.name} partner card`}
    >
      <Landmark size={22} aria-hidden="true" />
      <span>{partner.shortName}</span>
    </div>
  );
}

export default function LoanPartnersSection({ isMobile, reducedMotion }) {
  return (
    <section id="partners" className="section section-white" aria-labelledby="partners-heading">
      <div className="container">
        <ParallaxSectionHeader
          eyebrow="EMI & Education Loan Partners"
          title="Flexible Financing Guidance"
          reducedMotion={reducedMotion}
          align="center"
        />
        <h2 id="partners-heading" className="sr-only">
          EMI and Education Loan Partners
        </h2>

        <div className="partners-grid">
          {loanPartners.map((partner, idx) => (
            <motion.div
              key={partner.id}
              initial={reducedMotion ? false : { opacity: 0, y: 26, rotateX: 8 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              animate={
                reducedMotion || isMobile
                  ? undefined
                  : {
                      y: [0, idx % 2 === 0 ? -7 : 7, 0],
                    }
              }
              style={{ transformPerspective: 900 }}
            >
              <TiltCard className="partner-card" disabled={isMobile || reducedMotion}>
                <PartnerLogo partner={partner} />
                <h3 className="partner-name">{partner.name}</h3>
                <p className="partner-subtitle">{partner.subtitle}</p>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <p className="partners-footer-note">
          Helping students finance their education through trusted EMI and loan partners.
        </p>
      </div>
    </section>
  );
}
