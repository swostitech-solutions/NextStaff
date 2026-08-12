import React, { useState } from 'react';
import { CANDIDATE_PROFILES } from '../data/mockData';
import { CandidateProfile } from '../types';
import { 
  Building2, 
  Users, 
  CheckCircle2, 
  Clock, 
  Search, 
  Filter, 
  Star, 
  ShieldCheck, 
  Calendar, 
  FileText, 
  ChevronRight, 
  Plus, 
  Sparkles,
  ExternalLink,
  MessageSquare,
  Award
} from 'lucide-react';

interface EmployerDashboardProps {
  onOpenHireWizard: () => void;
}

export const EmployerDashboard: React.FC<EmployerDashboardProps> = ({ onOpenHireWizard }) => {
  const [candidates, setCandidates] = useState<CandidateProfile[]>(CANDIDATE_PROFILES);
  const [selectedCandidate, setSelectedCandidate] = useState<CandidateProfile | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [scheduledModal, setScheduledModal] = useState<CandidateProfile | null>(null);
  const [interviewDate, setInterviewDate] = useState('2026-08-14T14:00');

  const filteredCandidates = candidates.filter((cand) => {
    if (statusFilter !== 'All' && cand.status !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = cand.name.toLowerCase().includes(q);
      const matchTitle = cand.title.toLowerCase().includes(q);
      const matchTech = cand.techStack.some((t) => t.toLowerCase().includes(q));
      return matchName || matchTitle || matchTech;
    }
    return true;
  });

  const handleUpdateStatus = (candidateId: string, newStatus: CandidateProfile['status']) => {
    setCandidates((prev) =>
      prev.map((c) =>
        c.id === candidateId ? { ...c, status: newStatus, lastActivity: `Status updated to ${newStatus}` } : c
      )
    );
    if (selectedCandidate && selectedCandidate.id === candidateId) {
      setSelectedCandidate((prev) => prev ? { ...prev, status: newStatus } : null);
    }
  };

  const handleScheduleInterview = (e: React.FormEvent) => {
    e.preventDefault();
    if (scheduledModal) {
      handleUpdateStatus(scheduledModal.id, 'Interviewing');
      alert(`Interview successfully scheduled with ${scheduledModal.name} for ${interviewDate.replace('T', ' at ')}! Calendar invite sent.`);
      setScheduledModal(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6 lg:p-8 space-y-8">
      
      {/* Dashboard Minimalist Top Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/90 p-6 rounded-2xl border border-slate-800 shadow-xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Building2 className="w-5 h-5 text-indigo-400" />
            <span className="text-xs font-mono font-bold text-indigo-300 uppercase tracking-widest">
              Employer Hiring Portal • ApexFinTech Requisitions
            </span>
          </div>
          <h1 className="text-2xl font-bold text-white">Talent Pipeline & Candidate Manager</h1>
          <p className="text-xs text-slate-400">Manage pre-vetted senior software engineers assigned to your active hiring requisitions.</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onOpenHireWizard}
            className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl shadow-lg transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Open New Requisition</span>
          </button>
        </div>
      </div>

      {/* Metrics Cards Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
          <div className="text-[11px] font-mono text-slate-400 uppercase">Active Requisitions</div>
          <div className="text-2xl font-extrabold text-white font-mono mt-1">4 Open Roles</div>
          <div className="text-[10px] text-emerald-400 mt-1">2 Senior React, 1 AI Lead, 1 DevOps</div>
        </div>

        <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
          <div className="text-[11px] font-mono text-slate-400 uppercase">Pre-Vetted Shortlist</div>
          <div className="text-2xl font-extrabold text-indigo-400 font-mono mt-1">18 Candidates</div>
          <div className="text-[10px] text-slate-400 mt-1">Avg Score: 95.8 / 100</div>
        </div>

        <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
          <div className="text-[11px] font-mono text-slate-400 uppercase">Interviews Scheduled</div>
          <div className="text-2xl font-extrabold text-emerald-400 font-mono mt-1">6 Active</div>
          <div className="text-[10px] text-slate-300 mt-1">Next interview Today @ 2:00 PM</div>
        </div>

        <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
          <div className="text-[11px] font-mono text-slate-400 uppercase">Placement Success</div>
          <div className="text-2xl font-extrabold text-purple-400 font-mono mt-1">100% Guaranteed</div>
          <div className="text-[10px] text-slate-400 mt-1">14-Day Risk-Free Trial Active</div>
        </div>
      </div>

      {/* Pipeline Controls & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 p-4 rounded-xl border border-slate-800">
        <div className="flex-1 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search candidates by name, stack, or role..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <span className="text-xs text-slate-500 font-mono mr-1">Status:</span>
          {['All', 'Applied', 'Vetted', 'Interviewing', 'Offered', 'Hired'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                statusFilter === st
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-950 text-slate-400 hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Main Candidate Cards Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Candidates List */}
        <div className="lg:col-span-7 space-y-4">
          {filteredCandidates.map((cand) => {
            const isSelected = selectedCandidate?.id === cand.id;
            return (
              <div
                key={cand.id}
                onClick={() => setSelectedCandidate(cand)}
                className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-4 ${
                  isSelected
                    ? 'bg-slate-900 border-indigo-500 ring-1 ring-indigo-500 shadow-xl'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={cand.avatar}
                      alt={cand.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-slate-700 shrink-0"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-white">{cand.name}</h3>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-500/30 font-bold font-mono">
                          Score: {cand.vettingScore.overall}/100
                        </span>
                      </div>
                      <p className="text-xs text-indigo-300 font-medium">{cand.title}</p>
                      <p className="text-[11px] text-slate-400">{cand.location} • {cand.experienceYears} Years Exp</p>
                    </div>
                  </div>

                  <span className={`px-2.5 py-1 rounded-md text-xs font-bold font-mono ${
                    cand.status === 'Applied' ? 'bg-slate-800 text-slate-300' :
                    cand.status === 'Vetted' ? 'bg-indigo-950 text-indigo-300 border border-indigo-500/30' :
                    cand.status === 'Interviewing' ? 'bg-amber-950 text-amber-300 border border-amber-500/30' :
                    cand.status === 'Offered' ? 'bg-purple-950 text-purple-300 border border-purple-500/30' :
                    'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                  }`}>
                    {cand.status}
                  </span>
                </div>

                <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                  {cand.summary}
                </p>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1">
                  {cand.techStack.map((tech) => (
                    <span key={tech} className="px-2 py-0.5 bg-slate-950 text-slate-400 text-[10px] font-mono rounded border border-slate-800">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Bottom Row */}
                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="text-slate-400">Availability: <strong className="text-emerald-400">{cand.availability}</strong></span>
                  <span className="text-slate-300 font-mono font-bold">{cand.preferredRate}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Candidate Inspection Drawer / Detail Box */}
        <div className="lg:col-span-5">
          {selectedCandidate ? (
            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-6 sticky top-24 shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <img
                    src={selectedCandidate.avatar}
                    alt={selectedCandidate.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-indigo-500"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-white">{selectedCandidate.name}</h3>
                    <p className="text-xs text-indigo-300">{selectedCandidate.title}</p>
                    <p className="text-[11px] text-slate-400">{selectedCandidate.location}</p>
                  </div>
                </div>
              </div>

              {/* Vetting Score Matrix */}
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>NexStaff Vetting Assessment</span>
                  </span>
                  <span className="text-sm font-extrabold text-emerald-400 font-mono">
                    {selectedCandidate.vettingScore.overall}/100
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2 bg-slate-900 rounded-lg">
                    <span className="text-[10px] text-slate-500 block">Code Quality</span>
                    <span className="font-bold text-white font-mono">{selectedCandidate.vettingScore.codeQuality}%</span>
                  </div>
                  <div className="p-2 bg-slate-900 rounded-lg">
                    <span className="text-[10px] text-slate-500 block">System Design</span>
                    <span className="font-bold text-white font-mono">{selectedCandidate.vettingScore.systemDesign}%</span>
                  </div>
                  <div className="p-2 bg-slate-900 rounded-lg">
                    <span className="text-[10px] text-slate-500 block">Communication</span>
                    <span className="font-bold text-white font-mono">{selectedCandidate.vettingScore.communication}%</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Executive Overview</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{selectedCandidate.summary}</p>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Verified Tech Stack</h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedCandidate.techStack.map((tech) => (
                    <span key={tech} className="px-2.5 py-1 bg-slate-950 text-slate-200 text-xs font-mono rounded-lg border border-slate-800">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Status Update Quick Controls */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Update Pipeline Status</label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {(['Vetted', 'Interviewing', 'Offered', 'Hired'] as const).map((st) => (
                    <button
                      key={st}
                      onClick={() => handleUpdateStatus(selectedCandidate.id, st)}
                      className={`py-2 px-3 rounded-lg border font-semibold text-center transition-colors ${
                        selectedCandidate.status === st
                          ? 'bg-indigo-600 text-white border-indigo-500'
                          : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 space-y-2">
                <button
                  onClick={() => setScheduledModal(selectedCandidate)}
                  className="w-full py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-slate-950 font-bold text-xs rounded-xl shadow-lg flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Schedule Technical Interview</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center bg-slate-900/60 rounded-2xl border border-slate-800 space-y-3">
              <Users className="w-10 h-10 text-slate-500 mx-auto" />
              <h3 className="text-base font-bold text-white">Select a Candidate Profile</h3>
              <p className="text-xs text-slate-400">
                Click on any candidate card on the left to inspect detailed vetting breakdown, code samples, and schedule interviews.
              </p>
            </div>
          )}
        </div>

      </div>

      {/* Schedule Interview Modal */}
      {scheduledModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 max-w-md w-full space-y-4 text-slate-100">
            <h3 className="text-lg font-bold text-white">Schedule Interview with {scheduledModal.name}</h3>
            <p className="text-xs text-slate-400">Choose a convenient date and time for a 45-minute technical alignment video call.</p>

            <form onSubmit={handleScheduleInterview} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Interview Date & Time</label>
                <input
                  type="datetime-local"
                  required
                  value={interviewDate}
                  onChange={(e) => setInterviewDate(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="p-3 bg-indigo-950/40 rounded-xl border border-indigo-500/20 text-xs text-indigo-300 space-y-1">
                <div className="font-semibold">Automated Calendar Integration</div>
                <p className="text-[11px] text-slate-400">
                  A Google Meet / Zoom link and calendar invite will be automatically sent to both your engineering panel and the candidate.
                </p>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setScheduledModal(null)}
                  className="w-1/2 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold rounded-xl"
                >
                  Confirm Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
