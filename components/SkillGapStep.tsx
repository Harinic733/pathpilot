'use client';

import React, { useState } from 'react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  Tooltip,
} from 'recharts';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CareerMatch } from '@/lib/types';

interface SkillGapStepProps {
  career: CareerMatch;
  onBackToMatches: () => void;
  onProceedToRoadmap: () => void;
}

export function SkillGapStep({
  career,
  onBackToMatches,
  onProceedToRoadmap,
}: SkillGapStepProps) {
  const [priorityFilter, setPriorityFilter] = useState<'All' | 'High' | 'Medium' | 'Low'>('All');

  const filteredMissingSkills = career.missingSkills.filter((s) => {
    if (priorityFilter === 'All') return true;
    return s.priority === priorityFilter;
  });

  const highPriorityCount = career.missingSkills.filter((s) => s.priority === 'High').length;
  const mediumPriorityCount = career.missingSkills.filter((s) => s.priority === 'Medium').length;
  const lowPriorityCount = career.missingSkills.filter((s) => s.priority === 'Low').length;

  return (
    <div className="space-y-10 animate-fadeIn">
      {/* Selected Career Header Banner */}
      <div className="border-b border-[#E7E0D5] pb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-[#78716C]">
              <button
                type="button"
                onClick={onBackToMatches}
                className="inline-flex items-center space-x-1 text-[#C2410C] hover:underline"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Career Trajectories</span>
              </button>
              <span>/</span>
              <span>Section 02 · Skill-Gap Evaluation</span>
            </div>

            <div className="flex flex-wrap items-baseline gap-4">
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#1C1917]">
                {career.title}
              </h1>
              <span className="font-serif text-2xl font-bold text-[#C2410C]">
                {career.matchPercentage}% match
              </span>
            </div>

            <p className="text-sm text-[#57534E] max-w-2xl leading-relaxed">
              {career.summary}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#78716C] pt-1">
              <span>Salary: {career.salaryRange}</span>
              <span>·</span>
              <span>Market Outlook: {career.jobGrowth}</span>
            </div>
          </div>

          <div className="flex items-center space-x-3 shrink-0">
            <button
              type="button"
              onClick={onBackToMatches}
              className="px-4 py-2.5 border border-[#E7E0D5] hover:border-[#1C1917] bg-[#FFFFFF] text-xs font-mono uppercase tracking-wider text-[#1C1917] transition-colors"
            >
              Change Role
            </button>
            <button
              type="button"
              id="proceed-to-roadmap-top-btn"
              onClick={onProceedToRoadmap}
              className="inline-flex items-center space-x-2 px-5 py-2.5 border border-[#1C1917] bg-[#1C1917] hover:bg-[#C2410C] hover:border-[#C2410C] text-[#FAF7F2] text-xs font-mono uppercase tracking-wider transition-colors"
            >
              <span>View 12-Week Roadmap</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Radar Chart + Skill Gap Ranking */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Recharts Radar Chart */}
        <div className="lg:col-span-6 border border-[#E7E0D5] bg-[#FFFFFF] p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="pb-4 mb-4 border-b border-[#E7E0D5]">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C2410C] block mb-1">
                Visual Comparison
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1C1917]">
                Competency Radar Benchmark
              </h2>
            </div>
            <p className="text-xs text-[#57534E] leading-relaxed mb-4">
              Comparing your estimated baseline against entry requirements across 6 core pillars.
            </p>
          </div>

          {/* Minimalist Editorial Radar Chart */}
          <div className="w-full h-80 sm:h-96 py-2">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={career.radarSkills} outerRadius="70%">
                <PolarGrid stroke="#E7E0D5" strokeDasharray="2 2" />
                <PolarAngleAxis
                  dataKey="skill"
                  tick={{
                    fill: '#1C1917',
                    fontSize: 11,
                    fontFamily: 'var(--font-dm-sans), sans-serif',
                  }}
                />
                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 100]}
                  tick={{ fill: '#A8A29E', fontSize: 10 }}
                  stroke="#E7E0D5"
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-[#FFFFFF] p-3 border border-[#E7E0D5] text-xs space-y-1 shadow-none">
                          <p className="font-serif font-bold text-[#1C1917]">{data.skill}</p>
                          <p className="text-[#C2410C] font-mono">
                            Current baseline: {data.current} / 100
                          </p>
                          <p className="text-[#57534E] font-mono">
                            Required target: {data.required} / 100
                          </p>
                          <p className="text-[#78716C] font-mono text-[11px] pt-1 border-t border-[#E7E0D5]">
                            Gap: {Math.max(0, data.required - data.current)} points
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Legend
                  wrapperStyle={{
                    paddingTop: '16px',
                    fontSize: '11px',
                    fontFamily: 'var(--font-dm-sans), sans-serif',
                  }}
                  formatter={(value) => (
                    <span className="text-[#57534E] font-medium mr-4">{value}</span>
                  )}
                />
                {/* Single-color outline for Required standard */}
                <Radar
                  name="Target Required Benchmark"
                  dataKey="required"
                  stroke="#78716C"
                  strokeWidth={1.5}
                  fill="none"
                />
                {/* Filled accent for Current student level */}
                <Radar
                  name="Current Student Level"
                  dataKey="current"
                  stroke="#C2410C"
                  strokeWidth={2}
                  fill="#C2410C"
                  fillOpacity={0.16}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 pt-4 border-t border-[#E7E0D5] flex items-center justify-between text-[11px] font-mono text-[#78716C]">
            <span>0 = Beginner · 100 = Production Ready</span>
            <span className="text-[#C2410C]">Normalized scale</span>
          </div>
        </div>

        {/* Right Column: Missing Skills Ranked */}
        <div className="lg:col-span-6 border border-[#E7E0D5] bg-[#FFFFFF] p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between pb-4 mb-4 border-b border-[#E7E0D5] gap-3">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C2410C] block mb-1">
                  Priorities
                </span>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1C1917]">
                  Missing Skills & Gap Priority
                </h2>
              </div>

              {/* Priority Filter Buttons */}
              <div className="flex items-center space-x-1 border border-[#E7E0D5] p-0.5 bg-[#FAF7F2]">
                {(['All', 'High', 'Medium', 'Low'] as const).map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setPriorityFilter(filter)}
                    className={`px-2.5 py-1 text-xs font-mono uppercase transition-colors ${
                      priorityFilter === filter
                        ? 'bg-[#1C1917] text-[#FAF7F2]'
                        : 'text-[#78716C] hover:text-[#1C1917]'
                    }`}
                  >
                    {filter}
                    {filter === 'High' && ` (${highPriorityCount})`}
                    {filter === 'Medium' && ` (${mediumPriorityCount})`}
                    {filter === 'Low' && ` (${lowPriorityCount})`}
                  </button>
                ))}
              </div>
            </div>

            <p className="text-xs text-[#57534E] leading-relaxed mb-4">
              Identified capability gaps ranked by urgency to reach competitive market readiness.
            </p>

            {/* Missing Skills Cards */}
            <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
              {filteredMissingSkills.map((skill) => {
                const isHigh = skill.priority === 'High';
                const isMedium = skill.priority === 'Medium';

                return (
                  <div
                    key={skill.id}
                    className="p-4 border border-[#E7E0D5] bg-[#FAF7F2] space-y-2"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="flex items-baseline space-x-2">
                        <h3 className="font-bold text-sm text-[#1C1917]">{skill.name}</h3>
                        <span className="font-mono text-[10px] text-[#78716C]">
                          [{skill.category}]
                        </span>
                      </div>

                      <span
                        className={`text-[11px] font-mono uppercase tracking-wider shrink-0 font-medium ${
                          isHigh
                            ? 'text-[#C2410C]'
                            : isMedium
                            ? 'text-[#B45309]'
                            : 'text-[#78716C]'
                        }`}
                      >
                        {skill.priority} Priority
                      </span>
                    </div>

                    <p className="text-xs text-[#57534E] leading-relaxed">
                      {skill.reason}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Action */}
          <div className="mt-6 pt-4 border-t border-[#E7E0D5] flex items-center justify-between">
            <span className="text-xs font-mono text-[#78716C]">
              {career.missingSkills.length} identified study focus areas
            </span>
            <button
              type="button"
              id="proceed-to-roadmap-btn"
              onClick={onProceedToRoadmap}
              className="inline-flex items-center space-x-2 px-4 py-2 border border-[#1C1917] bg-[#1C1917] hover:bg-[#C2410C] hover:border-[#C2410C] text-[#FAF7F2] text-xs font-mono uppercase tracking-wider transition-colors"
            >
              <span>Build 12-Week Roadmap</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
