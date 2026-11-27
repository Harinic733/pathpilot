'use client';

import React, { useState } from 'react';
import { ArrowRight, Plus, X } from 'lucide-react';
import { StudentProfile, CareerMatch } from '@/lib/types';
import { DEMO_STUDENT } from '@/lib/mockData';

interface ProfileStepProps {
  profile: StudentProfile;
  setProfile: React.Dispatch<React.SetStateAction<StudentProfile>>;
  careers: CareerMatch[];
  onGenerateMatches: () => Promise<void>;
  isLoading: boolean;
  onSelectCareer: (career: CareerMatch) => void;
  source: 'gemini' | 'fallback' | null;
}

const EDUCATION_OPTIONS = [
  'Computer Science Undergraduate (3rd Year)',
  'Engineering / STEM Undergraduate',
  'Non-Technical Degree exploring Tech',
  'Pre-College / High School Senior',
  'Self-Taught Developer / Bootcamp Student',
  'Graduate / Master’s Candidate',
];

const WORK_STYLE_OPTIONS = [
  'Autonomous with regular team code reviews and clear product goals',
  'Collaborative & pair-programming in fast-paced product teams',
  'Structured research & systematic technical exploration',
  'Async-first remote workflow with written design documents',
];

const INTEREST_SUGGESTIONS = [
  'Software Engineering',
  'Applied Machine Learning',
  'Distributed Systems',
  'Interface Design',
  'Data Systems',
  'Security & Networks',
];

const SKILL_SUGGESTIONS = [
  'Python',
  'JavaScript',
  'React',
  'REST APIs',
  'Git',
  'SQL Fundamentals',
  'TypeScript',
  'Docker',
  'Next.js',
];

export function ProfileStep({
  profile,
  setProfile,
  careers,
  onGenerateMatches,
  isLoading,
  onSelectCareer,
  source,
}: ProfileStepProps) {
  const [skillInput, setSkillInput] = useState('');
  const [interestInput, setInterestInput] = useState('');

  const handleAddSkill = (skill: string) => {
    const trimmed = skill.trim();
    if (trimmed && !profile.skills.includes(trimmed)) {
      setProfile((prev) => ({
        ...prev,
        skills: [...prev.skills, trimmed],
      }));
      setSkillInput('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setProfile((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skillToRemove),
    }));
  };

  const handleAddInterest = (interest: string) => {
    const trimmed = interest.trim();
    if (trimmed && !profile.interests.includes(trimmed)) {
      setProfile((prev) => ({
        ...prev,
        interests: [...prev.interests, trimmed],
      }));
      setInterestInput('');
    }
  };

  const handleRemoveInterest = (interestToRemove: string) => {
    setProfile((prev) => ({
      ...prev,
      interests: prev.interests.filter((i) => i !== interestToRemove),
    }));
  };

  const handleLoadDemo = () => {
    setProfile({
      education: DEMO_STUDENT.education,
      interests: [...DEMO_STUDENT.interests],
      skills: [...DEMO_STUDENT.skills],
      workStyle: DEMO_STUDENT.workStyle,
    });
  };

  return (
    <div className="space-y-12 animate-fadeIn">
      {/* Asymmetric Hero with Large Serif Headline */}
      <div className="border-b border-[#E7E0D5] pb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C2410C] block mb-3">
              Section 01 · Student Background
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#1C1917] leading-[1.08]">
              Where your coursework meets the market.
            </h1>
            <p className="text-base text-[#57534E] mt-4 leading-relaxed max-w-xl">
              Tell us what you have studied and what you can build. We evaluate your background against real product teams and outline an honest 12-week study plan.
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              id="load-demo-student-btn"
              onClick={handleLoadDemo}
              className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-none border border-[#1C1917] bg-[#FAF7F2] hover:bg-[#1C1917] text-[#1C1917] hover:text-[#FAF7F2] text-xs font-mono uppercase tracking-wider transition-colors"
            >
              <span>Load sample student profile</span>
            </button>
          </div>
        </div>
      </div>

      {/* Profile Form */}
      <div className="border border-[#E7E0D5] bg-[#FFFFFF] p-6 sm:p-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Current Education */}
          <div className="space-y-2">
            <label className="text-xs font-mono uppercase tracking-wider text-[#78716C] block">
              01 / Current Education
            </label>
            <select
              value={profile.education}
              onChange={(e) =>
                setProfile((prev) => ({ ...prev, education: e.target.value }))
              }
              className="w-full editorial-input px-3.5 py-2.5 text-sm rounded-none bg-[#FFFFFF]"
            >
              {EDUCATION_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Work Style */}
          <div className="space-y-2">
            <label className="text-xs font-mono uppercase tracking-wider text-[#78716C] block">
              02 / Work & Team Preference
            </label>
            <select
              value={profile.workStyle}
              onChange={(e) =>
                setProfile((prev) => ({ ...prev, workStyle: e.target.value }))
              }
              className="w-full editorial-input px-3.5 py-2.5 text-sm rounded-none bg-[#FFFFFF]"
            >
              {WORK_STYLE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Fields & Interests */}
          <div className="space-y-3">
            <label className="text-xs font-mono uppercase tracking-wider text-[#78716C] block">
              03 / Topics of Interest
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Type interest and press Enter..."
                value={interestInput}
                onChange={(e) => setInterestInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddInterest(interestInput);
                  }
                }}
                className="flex-1 editorial-input px-3.5 py-2 text-sm rounded-none"
              />
              <button
                type="button"
                onClick={() => handleAddInterest(interestInput)}
                className="px-3.5 py-2 border border-[#E7E0D5] hover:border-[#1C1917] bg-[#FAF7F2] text-[#1C1917] text-xs font-mono uppercase transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Selected Interests */}
            <div className="flex flex-wrap gap-1.5 min-h-[30px]">
              {profile.interests.map((interest) => (
                <span
                  key={interest}
                  className="inline-flex items-center space-x-1.5 px-2.5 py-1 bg-[#FAF7F2] border border-[#E7E0D5] text-[#1C1917] text-xs font-medium"
                >
                  <span>{interest}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveInterest(interest)}
                    className="text-[#78716C] hover:text-[#1C1917]"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#78716C]">
              <span className="font-mono text-[11px]">Suggestions:</span>
              {INTEREST_SUGGESTIONS.filter((i) => !profile.interests.includes(i)).slice(0, 4).map((i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleAddInterest(i)}
                  className="px-2 py-0.5 border border-[#E7E0D5] hover:border-[#1C1917] bg-[#FFFFFF] text-[11px] text-[#57534E] transition-colors"
                >
                  + {i}
                </button>
              ))}
            </div>
          </div>

          {/* Current Skills Tags */}
          <div className="space-y-3">
            <label className="text-xs font-mono uppercase tracking-wider text-[#78716C] block">
              04 / Current Skills & Tools
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                id="skill-tag-input"
                placeholder="Type skill & press Enter (e.g. Python, React)..."
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddSkill(skillInput);
                  }
                }}
                className="flex-1 editorial-input px-3.5 py-2 text-sm rounded-none"
              />
              <button
                type="button"
                id="add-skill-btn"
                onClick={() => handleAddSkill(skillInput)}
                className="px-3.5 py-2 border border-[#E7E0D5] hover:border-[#1C1917] bg-[#FAF7F2] text-[#1C1917] text-xs font-mono uppercase transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Selected Skills Tags */}
            <div className="flex flex-wrap gap-1.5 min-h-[30px]">
              {profile.skills.length === 0 ? (
                <span className="text-xs text-[#78716C] italic py-1">
                  No skills listed yet. Add a few or load the sample profile.
                </span>
              ) : (
                profile.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center space-x-1.5 px-2.5 py-1 bg-[#FAF7F2] border border-[#E7E0D5] text-[#1C1917] text-xs font-medium"
                  >
                    <span>{skill}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(skill)}
                      className="text-[#78716C] hover:text-[#C2410C]"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#78716C]">
              <span className="font-mono text-[11px]">Quick add:</span>
              {SKILL_SUGGESTIONS.filter((s) => !profile.skills.includes(s)).slice(0, 5).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => handleAddSkill(s)}
                  className="px-2 py-0.5 border border-[#E7E0D5] hover:border-[#1C1917] bg-[#FFFFFF] text-[11px] text-[#57534E] transition-colors"
                >
                  + {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Submit Actions */}
        <div className="pt-6 border-t border-[#E7E0D5] flex flex-col sm:flex-row items-baseline justify-between gap-4">
          <p className="text-xs text-[#78716C] font-mono">
            Direct matching against current engineering role requirements.
          </p>

          <button
            type="button"
            id="generate-matches-btn"
            onClick={onGenerateMatches}
            disabled={isLoading || profile.skills.length === 0}
            className={`w-full sm:w-auto inline-flex items-center justify-center space-x-3 px-6 py-3 rounded-none text-xs font-mono uppercase tracking-wider transition-colors ${
              isLoading || profile.skills.length === 0
                ? 'bg-[#E7E0D5] text-[#A8A29E] cursor-not-allowed'
                : 'bg-[#1C1917] hover:bg-[#C2410C] text-[#FAF7F2]'
            }`}
          >
            {isLoading ? (
              <span>Evaluating profile against benchmarks...</span>
            ) : (
              <>
                <span>Evaluate career trajectories</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Loading Skeletons */}
      {isLoading && (
        <div className="space-y-4 pt-4 border-t border-[#E7E0D5]">
          <div className="text-xs font-mono uppercase tracking-wider text-[#78716C]">
            Mapping skill overlap and required competencies...
          </div>
          {[1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="p-6 border border-[#E7E0D5] bg-[#FFFFFF] animate-pulse space-y-3"
            >
              <div className="h-4 w-28 bg-[#E7E0D5]" />
              <div className="h-6 w-1/2 bg-[#F4EFE6]" />
              <div className="h-4 w-3/4 bg-[#FAF7F2]" />
            </div>
          ))}
        </div>
      )}

      {/* Career Matches: Ranked List with Large Match-Percentage Numerals */}
      {!isLoading && careers.length > 0 && (
        <div className="space-y-8 pt-4">
          <div className="border-b border-[#E7E0D5] pb-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C2410C] block mb-1">
                Evaluation Results
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-[#1C1917]">
                Top 3 Career Trajectories
              </h2>
            </div>

            {source && (
              <span className="text-xs font-mono text-[#78716C]">
                Source: {source === 'gemini' ? 'Gemini 2.5 Flash API' : 'Verified Reference Set'}
              </span>
            )}
          </div>

          {/* Ranked List Items */}
          <div className="divide-y divide-[#E7E0D5] border-y border-[#E7E0D5]">
            {careers.map((career, index) => (
              <div
                key={career.id || index}
                className="py-8 bg-[#FFFFFF] px-6 sm:px-8 hover:bg-[#FAF7F2]/60 transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              >
                {/* Left: Large match percentage numeral */}
                <div className="flex items-baseline lg:flex-col lg:items-start shrink-0 min-w-[120px]">
                  <span className="font-mono text-xs text-[#78716C] uppercase tracking-wider mr-3 lg:mr-0 mb-1">
                    Rank 0{index + 1}
                  </span>
                  <div className="flex items-baseline">
                    <span className="font-serif text-4xl sm:text-5xl font-bold text-[#C2410C] tracking-tight">
                      {career.matchPercentage}%
                    </span>
                    <span className="text-xs font-mono text-[#78716C] ml-1 uppercase">
                      match
                    </span>
                  </div>
                </div>

                {/* Center: Title, summary, and fit rationale */}
                <div className="flex-1 space-y-3 max-w-2xl">
                  <h3 className="font-serif text-2xl font-bold text-[#1C1917] tracking-tight">
                    {career.title}
                  </h3>

                  <p className="text-sm text-[#57534E] leading-relaxed">
                    {career.summary}
                  </p>

                  {/* "Why this fits you" quote */}
                  <div className="border-l-2 border-[#C2410C] pl-3 py-1 bg-[#FAF7F2] text-xs sm:text-sm text-[#57534E] italic leading-relaxed">
                    &ldquo;{career.fitRationale}&rdquo;
                  </div>

                  {/* Salary, growth & strengths */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 text-xs text-[#78716C]">
                    <span className="font-medium text-[#1C1917]">{career.salaryRange}</span>
                    <span>·</span>
                    <span>{career.jobGrowth}</span>
                    {career.keyStrengths && career.keyStrengths.length > 0 && (
                      <>
                        <span>·</span>
                        <span className="text-[#57534E]">
                          Foundations: {career.keyStrengths.slice(0, 3).join(', ')}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {/* Right: Select Action Button */}
                <div className="shrink-0 pt-2 lg:pt-0">
                  <button
                    type="button"
                    onClick={() => onSelectCareer(career)}
                    className="w-full lg:w-auto inline-flex items-center justify-center space-x-2 px-5 py-2.5 rounded-none border border-[#1C1917] bg-[#1C1917] hover:bg-[#C2410C] hover:border-[#C2410C] text-[#FAF7F2] text-xs font-mono uppercase tracking-wider transition-colors"
                  >
                    <span>Analyze Skill Gap & Roadmap</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
