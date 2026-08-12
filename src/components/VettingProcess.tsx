import React, { useState } from 'react';
import { VETTING_STAGES } from '../data/mockData';
import { 
  ShieldCheck, 
  Terminal, 
  CheckCircle2, 
  Code2, 
  Cpu, 
  Sparkles, 
  Award, 
  FileCode2,
  Users
} from 'lucide-react';

export const VettingProcess: React.FC = () => {
  const [activeStage, setActiveStage] = useState(0);

  const sampleChallenges = [
    {
      title: 'Stage 01: High-Throughput Memory Queue (Go/C++)',
      description: 'Candidates implement a lock-free ring buffer with O(1) concurrent write safety.',
      codeSnippet: `// Concurrent Ring Buffer Evaluation
type RingBuffer struct {
    capacity uint64
    mask     uint64
    buffer   []unsafe.Pointer
    head     uint64
    tail     uint64
}

func (rb *RingBuffer) Enqueue(item unsafe.Pointer) bool {
    // Atomic CAS Memory barrier check...
}`
    },
    {
      title: 'Stage 02: Distributed Vector Store Architecture',
      description: 'Candidates design a multi-region vector database with hybrid semantic search.',
      codeSnippet: `// System Architecture Verification
1. Read/Write SLA: <15ms 99th percentile
2. Sharding key: Hash(EmbeddingVector[0..128])
3. Consensus protocol: Raft group replication
4. Cache Strategy: LRU GPU Memory Swap`
    },
    {
      title: 'Stage 03: Live Refactoring & Code Review',
      description: 'Candidates identify memory leaks, race conditions, and security flaws in live production code.',
      codeSnippet: `// Code Review Evaluation Rubric:
[x] Prevented SQL Injection in ORM mapping
[x] Identified Unhandled Context Cancellation
[x] Applied React 19 UseMemo Memoization
[x] Configured Strict TypeScript Non-Nullable Types`
    },
    {
      title: 'Stage 04: Senior Communication & Agile Leadership',
      description: 'Evaluated on English fluency, async Slack communication, and sprint estimation accuracy.',
      codeSnippet: `// Soft Skills Evaluation Matrix
- English Fluency: C2 Bilingual Proficiency
- Stakeholder Engagement: 98/100
- Sprint Velocity Predictability: 96/100`
    }
  ];

  return (
    <section className="py-16 bg-slate-950 text-slate-100 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Top 1.8% Selection Standard</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Our 4-Stage Technical Vetting Pipeline
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            We reject 98% of applicants so you never waste engineering hours interviewing under-qualified resumes. Every NexStaff candidate is battle-tested.
          </p>
        </div>

        {/* 4 Pipeline Stage Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {VETTING_STAGES.map((stage, index) => {
            const isActive = activeStage === index;
            return (
              <button
                key={stage.step}
                onClick={() => setActiveStage(index)}
                className={`p-5 rounded-2xl border text-left transition-all relative space-y-3 flex flex-col justify-between ${
                  isActive
                    ? 'bg-slate-900 border-indigo-500 shadow-xl shadow-indigo-500/10 ring-1 ring-indigo-500'
                    : 'bg-slate-900/40 border-slate-800 hover:bg-slate-900/80 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                      STEP {stage.step}
                    </span>
                    <span className="text-[11px] font-mono font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-500/30">
                      {stage.passRate}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-white">{stage.title}</h3>
                  <p className="text-xs text-slate-400 leading-normal mt-1">{stage.description}</p>
                </div>

                <div className="pt-2 text-[11px] text-indigo-300 font-semibold flex items-center gap-1">
                  <span>View Assessment Rubric</span>
                  <span>→</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Live Code / Rubric Preview Terminal Box */}
        <div className="bg-slate-900/90 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
          <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <span className="text-xs font-mono text-slate-400 ml-2">
                nexstaff-vetting-engine / {sampleChallenges[activeStage].title}
              </span>
            </div>

            <span className="text-xs font-mono text-emerald-400 bg-emerald-950/80 px-2.5 py-0.5 rounded border border-emerald-500/30 font-semibold">
              PASSED • RATING 98/100
            </span>
          </div>

          <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 space-y-3">
              <h4 className="text-base font-bold text-white">{sampleChallenges[activeStage].title}</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                {sampleChallenges[activeStage].description}
              </p>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-400 space-y-1">
                <div className="text-indigo-400 font-mono font-semibold">Evaluated Competencies:</div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <span className="px-2 py-0.5 rounded bg-slate-900 text-slate-300 text-[10px] font-mono">Concurrent Safety</span>
                  <span className="px-2 py-0.5 rounded bg-slate-900 text-slate-300 text-[10px] font-mono">Memory Efficiency</span>
                  <span className="px-2 py-0.5 rounded bg-slate-900 text-slate-300 text-[10px] font-mono">Edge Case Coverage</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-slate-950 p-4 rounded-xl border border-slate-800/80 font-mono text-xs text-emerald-300 overflow-x-auto">
              <pre className="whitespace-pre">{sampleChallenges[activeStage].codeSnippet}</pre>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
