import React, { useState } from 'react';
import { NavTab, ViewMode } from '../types';
import { 
  Briefcase, 
  Users, 
  ShieldCheck, 
  Calculator, 
  Sparkles, 
  Building2, 
  UserCheck, 
  Menu, 
  X, 
  ArrowRight,
  Code2,
  ChevronRight
} from 'lucide-react';

interface HeaderProps {
  currentTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  viewMode: ViewMode;
  onChangeViewMode: (mode: ViewMode) => void;
  onOpenHireWizard: () => void;
  savedJobsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onSelectTab,
  viewMode,
  onChangeViewMode,
  onOpenHireWizard,
  savedJobsCount
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: NavTab; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Overview', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'jobs', label: 'Job Board', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'services', label: 'Services', icon: <Users className="w-4 h-4" /> },
    { id: 'vetting', label: 'Vetting Pipeline', icon: <ShieldCheck className="w-4 h-4" /> },
    { id: 'testimonials', label: 'Case Studies', icon: <Building2 className="w-4 h-4" /> },
    { id: 'calculator', label: 'Cost Calculator', icon: <Calculator className="w-4 h-4" /> },
  ];

  const handleNavClick = (tab: NavTab) => {
    onSelectTab(tab);
    if (viewMode !== 'website') {
      onChangeViewMode('website');
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-950/85 backdrop-blur-md border-b border-slate-800 text-slate-100 transition-all">
      {/* Top Banner Notice */}
      <div className="bg-gradient-to-r from-indigo-900/60 via-slate-900 to-emerald-950/60 text-xs py-1.5 px-4 text-center border-b border-indigo-500/20 text-slate-300 flex items-center justify-center gap-2">
        <span className="inline-flex items-center gap-1 text-emerald-400 font-medium px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/30">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Live Talent Pool
        </span>
        <span>48-Hour Guarantee: Source, Vet & Onboard Top 1% Senior Engineers</span>
        <button 
          onClick={onOpenHireWizard}
          className="hidden md:inline-flex items-center gap-1 text-indigo-300 underline hover:text-indigo-200 ml-2 font-medium"
        >
          Request Developers <ChevronRight className="w-3 h-3" />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-emerald-500 p-0.5 shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Code2 className="w-5 h-5 text-indigo-400 group-hover:text-emerald-400 transition-colors" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-bold tracking-tight text-white font-mono">NexStaff</span>
                <span className="text-xs px-1.5 py-0.5 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded font-semibold uppercase">Tech</span>
              </div>
              <p className="text-[10px] text-slate-400 tracking-wider">Top 1% Vetted Talent</p>
            </div>
          </button>
        </div>

        {/* Center Nav - Desktop */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-900/60 p-1 rounded-full border border-slate-800/80">
          {navItems.map((item) => {
            const isActive = viewMode === 'website' && currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.id === 'jobs' && savedJobsCount > 0 && (
                  <span className="ml-1 px-1.5 py-0.2 text-[10px] bg-emerald-500 text-slate-950 font-bold rounded-full">
                    {savedJobsCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Section: View Mode Selector & Action CTA */}
        <div className="flex items-center gap-3">
          {/* Portal View Switcher (Employer / Candidate / Public Website) */}
          <div className="hidden sm:flex items-center bg-slate-900 p-1 rounded-lg border border-slate-800 text-xs">
            <button
              onClick={() => onChangeViewMode('website')}
              className={`px-2.5 py-1 rounded-md transition-all font-medium ${
                viewMode === 'website' 
                  ? 'bg-slate-800 text-white shadow-sm' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Public Agency View"
            >
              Public Agency
            </button>
            <button
              onClick={() => onChangeViewMode('employer-dashboard')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all font-medium ${
                viewMode === 'employer-dashboard' 
                  ? 'bg-indigo-600 text-white shadow-sm' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Employer Hiring Portal"
            >
              <Building2 className="w-3 h-3" />
              <span>Employer Portal</span>
            </button>
            <button
              onClick={() => onChangeViewMode('candidate-dashboard')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all font-medium ${
                viewMode === 'candidate-dashboard' 
                  ? 'bg-emerald-600 text-white shadow-sm' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Candidate Job Seeker Portal"
            >
              <UserCheck className="w-3 h-3" />
              <span>Candidate Portal</span>
            </button>
          </div>

          {/* Primary CTA button */}
          <button
            onClick={onOpenHireWizard}
            className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white text-xs font-semibold rounded-lg shadow-md shadow-indigo-600/20 hover:shadow-indigo-600/40 transition-all border border-indigo-400/30"
          >
            <span>Hire Developers</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg bg-slate-900 text-slate-300 hover:text-white border border-slate-800"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950 border-b border-slate-800 px-4 py-4 space-y-3">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Navigation</div>
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center gap-2 p-2.5 rounded-lg text-xs font-medium text-left ${
                  viewMode === 'website' && currentTab === item.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-800">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Switch View Mode</div>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => { onChangeViewMode('website'); setMobileMenuOpen(false); }}
                className={`p-2.5 rounded-lg text-xs font-medium flex items-center justify-between ${
                  viewMode === 'website' ? 'bg-slate-800 text-white' : 'bg-slate-900/60 text-slate-400'
                }`}
              >
                <span>Public Agency Website</span>
                {viewMode === 'website' && <span className="text-xs text-emerald-400">Active</span>}
              </button>
              <button
                onClick={() => { onChangeViewMode('employer-dashboard'); setMobileMenuOpen(false); }}
                className={`p-2.5 rounded-lg text-xs font-medium flex items-center justify-between ${
                  viewMode === 'employer-dashboard' ? 'bg-indigo-600 text-white' : 'bg-slate-900/60 text-slate-400'
                }`}
              >
                <span className="flex items-center gap-2"><Building2 className="w-4 h-4" /> Employer Portal</span>
                {viewMode === 'employer-dashboard' && <span className="text-xs text-indigo-200">Active</span>}
              </button>
              <button
                onClick={() => { onChangeViewMode('candidate-dashboard'); setMobileMenuOpen(false); }}
                className={`p-2.5 rounded-lg text-xs font-medium flex items-center justify-between ${
                  viewMode === 'candidate-dashboard' ? 'bg-emerald-600 text-white' : 'bg-slate-900/60 text-slate-400'
                }`}
              >
                <span className="flex items-center gap-2"><UserCheck className="w-4 h-4" /> Candidate Job Seeker Portal</span>
                {viewMode === 'candidate-dashboard' && <span className="text-xs text-emerald-200">Active</span>}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
