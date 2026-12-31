import React from 'react';
import { universities, loanPartners } from '../data/portfolioData';

export default function Footer() {
  const logoCredits = [
    ...universities.filter((u) => u.logoPath && u.credit).map((u) => u.credit),
    ...universities.filter((u) => u.campusImagePath && u.campusCredit).map((u) => u.campusCredit),
    ...loanPartners.filter((p) => p.logoPath && p.credit).map((p) => p.credit),
  ];

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-copy">&copy; 2026 Shikha Singh. All rights reserved.</p>
        {logoCredits.length > 0 && (
          <p className="footer-credits">
            Third-party logos &amp; institutional marks belong to their respective owners:{' '}
            {logoCredits.join(' · ')}.
          </p>
        )}
      </div>
    </footer>
  );
}
