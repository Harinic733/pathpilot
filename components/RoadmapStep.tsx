'use client';

import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, RotateCcw } from 'lucide-react';
import { CareerMatch } from '@/lib/types';

interface RoadmapStepProps {
  career: CareerMatch;
  onBackToSkillGap: () => void;
  onResetAll: () => void;
}

export function RoadmapStep({
  career,
  onBackToSkillGap,
  onResetAll,
}: RoadmapStepProps) {
  const [activePhaseTab, setActivePhaseTab] = useState<number | 'all'>('all');
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({});

  const storageKey = `pathpilot_tasks_${career.id}`;

  // Load from localStorage on mount or career change
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(storageKey);
        if (saved) {
          setCompletedTasks(JSON.parse(saved));
        } else {
          setCompletedTasks({});
        }
      } catch (e) {
        console.error('Failed reading localStorage', e);
      }
    }
  }, [career.id, storageKey]);

  // Toggle milestone task checkbox
  const handleToggleTask = (taskId: string) => {
    setCompletedTasks((prev) => {
      const next = { ...prev, [taskId]: !prev[taskId] };
      if (typeof window !== 'undefined') {
        try {
          localStorage.setItem(storageKey, JSON.stringify(next));
        } catch (e) {
          console.error('Failed writing to localStorage', e);
        }
      }
      return next;
    });
  };

  const handleResetProgress = () => {
    if (confirm('Reset your progress checkboxes for this career roadmap?')) {
      setCompletedTasks({});
      if (typeof window !== 'undefined') {
        localStorage.removeItem(storageKey);
      }
    }
  };

  // Calculate task completion counts
  let totalTasks = 0;
  let completedCount = 0;

  career.roadmap.forEach((phase) => {
    phase.weeks.forEach((week) => {
      week.tasks.forEach((task) => {
        totalTasks += 1;
        if (completedTasks[task.id]) {
          completedCount += 1;
        }
      });
    });
  });

  const progressPercentage = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

  const filteredPhases = career.roadmap.filter((p) => {
    if (activePhaseTab === 'all') return true;
    return p.phaseNumber === activePhaseTab;
  });

  return (
    <div className="space-y-10 animate-fadeIn">
      {/* Top Banner */}
      <div className="border-b border-[#E7E0D5] pb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-[#78716C]">
              <button
                type="button"
                onClick={onBackToSkillGap}
                className="inline-flex items-center space-x-1 text-[#C2410C] hover:underline"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Skill-Gap Benchmark</span>
              </button>
              <span>/</span>
              <span>Section 03 · 12-Week Curriculum</span>
            </div>

            <div className="flex flex-wrap items-baseline gap-4">
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#1C1917]">
                {career.title} Learning Roadmap
              </h1>
              <span className="font-mono text-xs uppercase tracking-wider text-[#78716C]">
                [12 Weeks Phased]
              </span>
            </div>

            <p className="text-sm text-[#57534E] max-w-2xl leading-relaxed">
              A structured weekly sequence designed to take you from foundational understanding to a defensible portfolio project.
            </p>
          </div>

          <div className="flex items-center space-x-3 shrink-0">
            <button
              type="button"
              onClick={handleResetProgress}
              className="inline-flex items-center space-x-1.5 px-3.5 py-2 border border-[#E7E0D5] hover:border-[#1C1917] bg-[#FFFFFF] text-xs font-mono uppercase tracking-wider text-[#57534E] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Checks</span>
            </button>
            <button
              type="button"
              onClick={onResetAll}
              className="px-4 py-2 border border-[#E7E0D5] hover:border-[#1C1917] bg-[#FFFFFF] text-xs font-mono uppercase tracking-wider text-[#1C1917] transition-colors"
            >
              Start New Search
            </button>
          </div>
        </div>

        {/* Real-time Progress Bar */}
        <div className="mt-8 pt-6 border-t border-[#E7E0D5]">
          <div className="flex items-baseline justify-between gap-2 mb-2">
            <div className="flex items-baseline space-x-2">
              <span className="text-xs font-mono uppercase tracking-wider text-[#1C1917] font-semibold">
                ROADMAP COMPLETION STATUS
              </span>
              <span className="text-xs font-mono text-[#78716C]">
                ({completedCount} of {totalTasks} milestones achieved)
              </span>
            </div>
            <span className="font-serif text-xl font-bold text-[#C2410C]">
              {progressPercentage}%
            </span>
          </div>

          {/* Minimal 1px / 2px progress track */}
          <div className="w-full h-1.5 bg-[#E7E0D5] overflow-hidden">
            <div
              id="roadmap-progress-bar"
              className="h-full bg-[#C2410C] transition-all duration-300 ease-out"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Phase Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setActivePhaseTab('all')}
          className={`px-4 py-2 text-xs font-mono uppercase tracking-wider transition-colors ${
            activePhaseTab === 'all'
              ? 'bg-[#1C1917] text-[#FAF7F2]'
              : 'border border-[#E7E0D5] bg-[#FFFFFF] text-[#57534E] hover:border-[#1C1917]'
          }`}
        >
          All 12 Weeks
        </button>

        {career.roadmap.map((phase) => (
          <button
            key={phase.phaseNumber}
            type="button"
            onClick={() => setActivePhaseTab(phase.phaseNumber)}
            className={`px-4 py-2 text-xs font-mono uppercase tracking-wider transition-colors ${
              activePhaseTab === phase.phaseNumber
                ? 'bg-[#1C1917] text-[#FAF7F2]'
                : 'border border-[#E7E0D5] bg-[#FFFFFF] text-[#57534E] hover:border-[#1C1917]'
            }`}
          >
            Phase {phase.phaseNumber}: {phase.weekRange}
          </button>
        ))}
      </div>

      {/* Vertical Timeline per Phase */}
      <div className="space-y-12">
        {filteredPhases.map((phase) => (
          <section
            key={phase.phaseNumber}
            className="border border-[#E7E0D5] bg-[#FFFFFF] p-6 sm:p-10 space-y-8"
          >
            {/* Phase Header */}
            <div className="flex flex-col lg:flex-row lg:items-start justify-between pb-6 border-b border-[#E7E0D5] gap-6">
              <div className="max-w-xl space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C2410C] block">
                  {phase.weekRange}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917] tracking-tight">
                  {phase.phaseName}
                </h2>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  {phase.focus}
                </p>
              </div>

              {/* Milestone Mini-Project Inset Box */}
              <div className="p-5 border border-[#E7E0D5] bg-[#FAF7F2] max-w-md space-y-2 lg:shrink-0">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C2410C] block">
                  Phase {phase.phaseNumber} Milestone Project
                </span>
                <h4 className="font-serif text-base font-bold text-[#1C1917]">
                  {phase.miniProject.title}
                </h4>
                <p className="text-xs text-[#57534E] leading-relaxed">
                  {phase.miniProject.description}
                </p>
                <div className="pt-2 text-[11px] font-mono text-[#78716C] border-t border-[#E7E0D5]">
                  <span className="font-medium text-[#1C1917]">Deliverable: </span>
                  {phase.miniProject.deliverable}
                </div>
              </div>
            </div>

            {/* Vertical Timeline: Connecting Line with Week Markers */}
            <div className="relative pl-6 sm:pl-8 space-y-10">
              {/* Continuous vertical timeline line */}
              <div className="absolute left-[7px] sm:left-[11px] top-3 bottom-3 w-[1px] bg-[#E7E0D5]" />

              {phase.weeks.map((week) => (
                <div key={week.weekNumber} className="relative space-y-4">
                  {/* Timeline Week Node Marker on the vertical line */}
                  <div className="absolute -left-[27px] sm:-left-[31px] top-1 w-2.5 h-2.5 rounded-full border border-[#1C1917] bg-[#FAF7F2]" />

                  {/* Week Title & Description */}
                  <div>
                    <div className="flex items-baseline space-x-2">
                      <span className="font-mono text-xs font-semibold text-[#C2410C]">
                        Week {week.weekNumber}
                      </span>
                      <span className="text-xs text-[#78716C]">·</span>
                      <h3 className="font-serif text-lg font-bold text-[#1C1917]">
                        {week.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-[#57534E] mt-1 leading-relaxed max-w-2xl">
                      {week.description}
                    </p>
                  </div>

                  {/* Weekly Milestone Tasks with Checkboxes */}
                  <div className="space-y-2 pt-1">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#78716C] block">
                      Weekly Milestones
                    </span>
                    <div className="grid grid-cols-1 gap-2">
                      {week.tasks.map((task) => {
                        const isChecked = !!completedTasks[task.id];
                        return (
                          <label
                            key={task.id}
                            className={`flex items-start space-x-3 p-2.5 border transition-colors cursor-pointer select-none ${
                              isChecked
                                ? 'bg-[#FAF7F2] border-[#E7E0D5]'
                                : 'bg-[#FFFFFF] border-[#E7E0D5] hover:border-[#1C1917]'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => handleToggleTask(task.id)}
                              className="mt-0.5 w-4 h-4 rounded-none accent-[#C2410C] cursor-pointer"
                            />
                            <span
                              className={`text-xs leading-relaxed ${
                                isChecked
                                  ? 'line-through text-[#A8A29E]'
                                  : 'text-[#1C1917]'
                              }`}
                            >
                              {task.text}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* Curated Free Resources */}
                  {week.resources && week.resources.length > 0 && (
                    <div className="pt-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#78716C] block mb-1.5">
                        Recommended Reading & References
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {week.resources.map((res, rIdx) => (
                          <a
                            key={rIdx}
                            href={res.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center space-x-1.5 px-3 py-1.5 border border-[#E7E0D5] hover:border-[#1C1917] bg-[#FAF7F2] text-xs text-[#1C1917] transition-colors"
                          >
                            <span className="font-mono text-[10px] text-[#78716C]">
                              [{res.platform}]
                            </span>
                            <span>{res.title}</span>
                            <ArrowUpRight className="w-3 h-3 text-[#78716C]" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
