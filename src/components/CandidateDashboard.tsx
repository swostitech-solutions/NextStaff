import React from 'react';
import { APPLIED_TRACKER_ITEMS, JOB_LISTINGS } from '../data/mockData';
import { JobListing } from '../types';
import { 
  UserCheck, 
  ShieldCheck, 
  Briefcase, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  FileText, 
  Code2, 
  Sparkles,
  Award,
  Upload
} from 'lucide-react';

interface CandidateDashboardProps {
  onSelectTab: (tab: string) => void;
  appliedJobIds: string[];
}

export const CandidateDashboard: React.FC<CandidateDashboardProps> = ({ onSelectTab, appliedJobIds }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6 lg:p-8 space-y-8">
      
      {/* Candidate Profile Header Card */}
      <div className="bg-slate-900/90 p-6 rounded-2xl border border-slate-800 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-indigo-500 to-emerald-400 p-0.5 shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
              alt="Alex Vance"
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-white">Alex Vance</h1>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/30 font-mono font-bold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Top 1.8% Verified Developer</span>
              </span>
            </div>
            <p className="text-xs text-indigo-300">Senior Staff AI & Full Stack Architect • Austin, TX</p>
            <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-1">
              <span>Overall Vetting Score: <strong className="text-emerald-400 font-mono">96 / 100</strong></span>
              <span>•</span>
              <span>Availability: <strong className="text-white">Immediate</strong></span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onSelectTab('jobs')}
            className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl shadow-md transition-all"
          >
            <Briefcase className="w-4 h-4" />
            <span>Browse 50+ Open Roles</span>
          </button>
        </div>
      </div>

      {/* Profile Completeness & Vetting Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
            <span>Profile Completeness</span>
            <span className="text-emerald-400 font-mono font-bold">94%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-950 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 w-[94%]" />
          </div>
          <p className="text-[11px] text-slate-400 pt-1">
            Verified GitHub repositories, code challenge recording, and English fluency interview complete.
          </p>
        </div>

        <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800 space-y-1">
          <div className="text-xs font-semibold text-slate-400 uppercase font-mono">Technical Vetting Result</div>
          <div className="text-2xl font-extrabold text-emerald-400 font-mono">Level 4 Passed</div>
          <p className="text-[11px] text-slate-400">
            Cleared C++/Python concurrency, distributed system design, and live code pairing panel.
          </p>
        </div>

        <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800 space-y-1">
          <div className="text-xs font-semibold text-slate-400 uppercase font-mono">Profile Views This Week</div>
          <div className="text-2xl font-extrabold text-indigo-400 font-mono">24 CTO Views</div>
          <p className="text-[11px] text-slate-400">
            3 client talent partners requested introductory interviews today.
          </p>
        </div>

      </div>

      {/* Active Application Tracker */}
      <div className="bg-slate-900/90 p-6 rounded-2xl border border-slate-800 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-indigo-400" />
            <span>Active Application Pipeline ({APPLIED_TRACKER_ITEMS.length})</span>
          </h2>
          <span className="text-xs text-slate-400 font-mono">Real-Time Status Updates</span>
        </div>

        <div className="space-y-4">
          {APPLIED_TRACKER_ITEMS.map((item) => (
            <div key={item.jobId} className="p-5 bg-slate-950 rounded-xl border border-slate-800/80 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-mono text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                    {item.companyName}
                  </span>
                  <h3 className="text-base font-bold text-white mt-1">{item.jobTitle}</h3>
                  <span className="text-[11px] text-slate-500">Applied on {item.appliedDate}</span>
                </div>

                <span className="px-3 py-1 rounded-full text-xs font-bold font-mono bg-emerald-950 text-emerald-300 border border-emerald-500/30 w-fit">
                  {item.status}
                </span>
              </div>

              {/* Progress Steps */}
              <div className="grid grid-cols-4 gap-2 pt-2 border-t border-slate-900 text-[10px] sm:text-xs">
                <div className="p-2 rounded bg-indigo-950/60 border border-indigo-500/30 text-indigo-200">
                  <span className="font-bold block">1. Applied</span>
                  <span className="text-[10px] text-slate-400">Completed</span>
                </div>
                <div className="p-2 rounded bg-indigo-950/60 border border-indigo-500/30 text-indigo-200">
                  <span className="font-bold block">2. Technical Vetting</span>
                  <span className="text-[10px] text-slate-400">Passed (96/100)</span>
                </div>
                <div className="p-2 rounded bg-amber-950/60 border border-amber-500/30 text-amber-200 font-bold">
                  <span className="block">3. Client Interview</span>
                  <span className="text-[10px] text-slate-300">Scheduled Today</span>
                </div>
                <div className="p-2 rounded bg-slate-900 text-slate-500">
                  <span className="font-bold block">4. Offer</span>
                  <span className="text-[10px]">Pending</span>
                </div>
              </div>

              <div className="p-3 bg-slate-900 rounded-lg text-xs text-slate-300">
                <strong className="text-emerald-400">Next Action Step:</strong> {item.nextStep}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Matching Jobs */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-emerald-400" />
          <span>Recommended AI & High-Match Positions</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {JOB_LISTINGS.slice(0, 4).map((job) => (
            <div key={job.id} className="p-5 bg-slate-900/80 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-indigo-400 font-semibold">{job.companyName}</span>
                <span className="text-xs font-mono font-bold text-emerald-400">
                  ${job.salaryMin.toLocaleString()} - ${job.salaryMax.toLocaleString()} / yr
                </span>
              </div>
              <h3 className="text-sm font-bold text-white">{job.title}</h3>
              <p className="text-xs text-slate-400 line-clamp-2">{job.description}</p>
              <button
                onClick={() => onSelectTab('jobs')}
                className="w-full py-2 bg-slate-950 hover:bg-indigo-600 text-slate-300 hover:text-white text-xs font-semibold rounded-lg transition-colors border border-slate-800"
              >
                Inspect & Apply Now
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
