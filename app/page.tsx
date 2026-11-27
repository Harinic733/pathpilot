'use client';

import React, { useState, useEffect } from 'react';
import { WizardProgress } from '@/components/WizardProgress';
import { ProfileStep } from '@/components/ProfileStep';
import { SkillGapStep } from '@/components/SkillGapStep';
import { RoadmapStep } from '@/components/RoadmapStep';
import { StudentProfile, CareerMatch, RecommendationResponse } from '@/lib/types';
import { FALLBACK_CAREERS } from '@/lib/mockData';

export default function Home() {
  const [step, setStep] = useState<number>(1);
  const [profile, setProfile] = useState<StudentProfile>({
    education: 'Computer Science Undergraduate (3rd Year)',
    interests: ['Software Engineering', 'Applied Machine Learning'],
    skills: ['Python', 'JavaScript', 'React'],
    workStyle: 'Autonomous with regular team code reviews and clear product goals',
  });
  const [careers, setCareers] = useState<CareerMatch[]>([]);
  const [selectedCareer, setSelectedCareer] = useState<CareerMatch | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [source, setSource] = useState<'gemini' | 'fallback' | null>(null);

  // Restore state from localStorage on first mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const savedProfile = localStorage.getItem('pathpilot_profile');
        if (savedProfile) {
          setProfile(JSON.parse(savedProfile));
        }

        const savedCareers = localStorage.getItem('pathpilot_careers');
        if (savedCareers) {
          const parsedCareers: CareerMatch[] = JSON.parse(savedCareers);
          setCareers(parsedCareers);

          const savedSelectedId = localStorage.getItem('pathpilot_selected_career_id');
          if (savedSelectedId) {
            const found = parsedCareers.find((c) => c.id === savedSelectedId);
            if (found) setSelectedCareer(found);
          }
        }
      } catch (err) {
        console.error('Error loading stored profile data', err);
      }
    }
  }, []);

  // Save profile to localStorage when modified
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('pathpilot_profile', JSON.stringify(profile));
      } catch (err) {
        console.error('Error saving profile', err);
      }
    }
  }, [profile]);

  // Handler: Generate career matches via Next.js API route
  const handleGenerateMatches = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile }),
      });

      const data: RecommendationResponse = await response.json();

      if (data && data.careers && data.careers.length > 0) {
        setCareers(data.careers);
        setSource(data.source);
        if (typeof window !== 'undefined') {
          localStorage.setItem('pathpilot_careers', JSON.stringify(data.careers));
        }
      } else {
        setCareers(FALLBACK_CAREERS);
        setSource('fallback');
      }
    } catch (err) {
      console.error('API call failed, switching to reference dataset:', err);
      setCareers(FALLBACK_CAREERS);
      setSource('fallback');
    } finally {
      setIsLoading(false);
    }
  };

  // Handler: Select a career card
  const handleSelectCareer = (career: CareerMatch) => {
    setSelectedCareer(career);
    if (typeof window !== 'undefined') {
      localStorage.setItem('pathpilot_selected_career_id', career.id);
    }
    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Reset entire search
  const handleResetAll = () => {
    setStep(1);
    setSelectedCareer(null);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('pathpilot_selected_career_id');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col md:flex-row gap-10 lg:gap-14 items-start pb-20">
      {/* Sticky Left Step Navigation (Numbered, Editorial) */}
      <aside className="w-full md:w-64 lg:w-72 shrink-0 md:sticky md:top-8">
        <WizardProgress
          currentStep={step}
          onStepClick={(targetStep) => {
            setStep(targetStep);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          hasMatches={careers.length > 0}
          hasSelectedCareer={selectedCareer !== null}
        />

        <div className="hidden md:block mt-10 pt-6 border-t border-[#E7E0D5] pr-8 text-xs text-[#78716C] space-y-2 font-mono">
          <p>Index · Volume 01</p>
          <p className="text-[11px] text-[#A8A29E]">All roadmaps calibrate against entry-level software & AI engineering expectations.</p>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 w-full">
        {step === 1 && (
          <ProfileStep
            profile={profile}
            setProfile={setProfile}
            careers={careers}
            onGenerateMatches={handleGenerateMatches}
            isLoading={isLoading}
            onSelectCareer={handleSelectCareer}
            source={source}
          />
        )}

        {step === 2 && selectedCareer && (
          <SkillGapStep
            career={selectedCareer}
            onBackToMatches={() => {
              setStep(1);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onProceedToRoadmap={() => {
              setStep(3);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {step === 3 && selectedCareer && (
          <RoadmapStep
            career={selectedCareer}
            onBackToSkillGap={() => {
              setStep(2);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onResetAll={handleResetAll}
          />
        )}
      </div>
    </div>
  );
}
