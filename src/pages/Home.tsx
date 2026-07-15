import React from 'react';
import { Hero } from '../components/sections/Hero';
import { Logos } from '../components/sections/Logos';
import { ValueMatrix } from '../components/sections/ValueMatrix';
import { Principles } from '../components/sections/Principles';
import { Outcomes } from '../components/sections/Outcomes';
import { CaseStudies } from '../components/sections/CaseStudies';
import { FounderLetter } from '../components/sections/FounderLetter';
import { BehindScenes } from '../components/sections/BehindScenes';
import { LiveDashboard } from '../components/sections/LiveDashboard';
import { Testimonials } from '../components/sections/Testimonials';
import { TechStack } from '../components/sections/TechStack';
import { Timeline } from '../components/sections/Timeline';

export const Home: React.FC = () => {
  return (
    <div className="space-y-4">
      <Hero />
      <Logos />
      <Principles />
      <ValueMatrix />
      <Outcomes />
      <CaseStudies />
      <TechStack />
      <Timeline />
      <BehindScenes />
      <LiveDashboard />
      <Testimonials />
      <FounderLetter />
    </div>
  );
};
