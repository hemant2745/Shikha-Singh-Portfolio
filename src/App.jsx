import React from 'react';
import { MotionConfig } from 'framer-motion';
import { useDevicePerformance } from './hooks/useDevicePerformance';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import AchievementsSection from './components/AchievementsSection';
import UniversitiesSection from './components/UniversitiesSection';
import LoanPartnersSection from './components/LoanPartnersSection';
import SkillsSection from './components/SkillsSection';
import EducationSection from './components/EducationSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const { isMobile, reducedMotion, dpr } = useDevicePerformance();

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        {/* 1. Hero */}
        <HeroSection isMobile={isMobile} reducedMotion={reducedMotion} dpr={dpr} />

        {/* 2. About */}
        <AboutSection isMobile={isMobile} reducedMotion={reducedMotion} />

        {/* 3. Experience */}
        <ExperienceSection isMobile={isMobile} reducedMotion={reducedMotion} />

        {/* 4. Achievements */}
        <AchievementsSection isMobile={isMobile} reducedMotion={reducedMotion} />

        {/* 5. Universities I Work With */}
        <UniversitiesSection isMobile={isMobile} reducedMotion={reducedMotion} />

        {/* 6. EMI and Education Loan Partners */}
        <LoanPartnersSection isMobile={isMobile} reducedMotion={reducedMotion} />

        {/* 7. Skills */}
        <SkillsSection isMobile={isMobile} reducedMotion={reducedMotion} />

        {/* 8. Education */}
        <EducationSection isMobile={isMobile} reducedMotion={reducedMotion} />

        {/* 9. Contact */}
        <ContactSection isMobile={isMobile} reducedMotion={reducedMotion} />
      </main>

      <Footer />
    </MotionConfig>
  );
}
