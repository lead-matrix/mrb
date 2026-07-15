import React from 'react';
import { SystemArch } from '../components/strategy/SystemArch';
import { RoiCalc } from '../components/strategy/RoiCalc';
import { SpeedSlider } from '../components/strategy/SpeedSlider';

export const StrategyLab: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 pt-32 pb-24 space-y-16">
      
      {/* Intro */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
          Interactive Strategy Lab
        </h1>
        <p className="text-sm text-gray-400">
          Explore visual mapping diagrams, calculate estimated revenue benefits, and slide between legacy layouts vs. modern static architectures.
        </p>
      </div>

      {/* Components grid/layout */}
      <SystemArch />
      <RoiCalc />
      <SpeedSlider />

    </div>
  );
};
