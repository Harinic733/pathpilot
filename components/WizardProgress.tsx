'use client';

import React from 'react';

interface WizardProgressProps {
  currentStep: number;
  onStepClick: (step: number) => void;
  hasMatches: boolean;
  hasSelectedCareer: boolean;
}

export function WizardProgress({
  currentStep,
  onStepClick,
  hasMatches,
  hasSelectedCareer,
}: WizardProgressProps) {
  const steps = [
    {
      id: 1,
      numeral: '01',
      title: 'Profile & Trajectories',
      description: 'Your background, coursework, and skills',
      isAccessible: true,
      isCompleted: hasMatches && currentStep > 1,
    },
    {
      id: 2,
      numeral: '02',
      title: 'Skill-Gap Benchmark',
      description: 'Honest evaluation against market realities',
      isAccessible: hasMatches,
      isCompleted: hasSelectedCareer && currentStep > 2,
    },
    {
      id: 3,
      numeral: '03',
      title: '12-Week Roadmap',
      description: 'Structured weekly milestones & mini projects',
      isAccessible: hasSelectedCareer,
      isCompleted: false,
    },
  ];

  return (
    <nav className="w-full">
      {/* Editorial Numbered Step List */}
      <div className="flex md:flex-col gap-3 md:gap-6 border-b md:border-b-0 md:border-r border-[#E7E0D5] pb-6 md:pb-0 md:pr-8">
        <div className="hidden md:block pb-2 mb-2 border-b border-[#E7E0D5]">
          <span className="text-[11px] uppercase tracking-[0.2em] font-medium text-[#78716C]">
            Navigation
          </span>
        </div>

        {steps.map((s) => {
          const isActive = currentStep === s.id;
          const isClickable = s.isAccessible && s.id !== currentStep;

          return (
            <button
              key={s.id}
              type="button"
              onClick={() => isClickable && onStepClick(s.id)}
              disabled={!s.isAccessible}
              className={`group text-left transition-all duration-200 flex-1 md:flex-none py-2 px-1 relative ${
                isActive
                  ? 'opacity-100'
                  : s.isAccessible
                  ? 'opacity-70 hover:opacity-100 cursor-pointer'
                  : 'opacity-35 cursor-not-allowed'
              }`}
            >
              {/* Left Accent indicator for active step on desktop */}
              {isActive && (
                <span className="hidden md:block absolute -left-8 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-[#C2410C]" />
              )}

              <div className="flex items-baseline space-x-2">
                <span
                  className={`font-mono text-xs font-semibold ${
                    isActive ? 'text-[#C2410C]' : 'text-[#78716C]'
                  }`}
                >
                  {s.numeral}
                </span>
                <span
                  className={`text-sm font-medium tracking-tight ${
                    isActive
                      ? 'text-[#1C1917] font-semibold'
                      : 'text-[#57534E] group-hover:text-[#1C1917]'
                  }`}
                >
                  {s.title}
                </span>
              </div>

              <p className="hidden md:block text-xs text-[#78716C] mt-1 pl-6 leading-relaxed">
                {s.description}
              </p>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
