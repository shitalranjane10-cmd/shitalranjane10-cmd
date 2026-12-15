/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { ProgramsSection } from './components/ProgramsSection';
import { MembershipSection } from './components/MembershipSection';
import { TrainersSection } from './components/TrainersSection';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { CtaAndContactSection } from './components/CtaAndContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [preselectedGoal, setPreselectedGoal] = useState('');
  const [preselectedPlan, setPreselectedPlan] = useState('');

  const handleNavigate = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleEnquireProgram = useCallback(
    (programTitle: string) => {
      setPreselectedGoal(programTitle);
      handleNavigate('contact');
    },
    [handleNavigate]
  );

  const handleEnquirePlan = useCallback(
    (planName: string) => {
      setPreselectedPlan(planName);
      handleNavigate('contact');
    },
    [handleNavigate]
  );

  return (
    <div className="min-h-screen bg-[#131313] text-[#e5e2e1]">
      <Navbar onNavigate={handleNavigate} />
      <main>
        <HeroSection onNavigate={handleNavigate} />
        <AboutSection onNavigate={handleNavigate} />
        <FacilitiesSection />
        <ProgramsSection onEnquireProgram={handleEnquireProgram} />
        <MembershipSection onEnquirePlan={handleEnquirePlan} />
        <TrainersSection />
        <GallerySection />
        <TestimonialsSection />
        <CtaAndContactSection
          preselectedGoal={preselectedGoal}
          preselectedPlan={preselectedPlan}
          onNavigate={handleNavigate}
        />
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
