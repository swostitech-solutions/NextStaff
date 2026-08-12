import React, { useState, useEffect } from 'react';
import { NavTab } from '../types';
import { 
  Search, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  Users, 
  TrendingUp, 
  CheckCircle2, 
  ArrowRight,
  Code2,
  Terminal,
  Zap,
  Star
} from 'lucide-react';

interface HeroProps {
  onSelectTab: (tab: NavTab) => void;
  onOpenHireWizard: () => void;
  onQuickSearch: (role: string, tech: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onSelectTab,
  onOpenHireWizard,
  onQuickSearch
}) => {
  const [searchRole, setSearchRole] = useState('');
  const [searchTech, setSearchTech] = useState('');
  const [tickerIndex, setTickerIndex] = useState(0);

  const livePlacements = [
    "🔥 Placed: Staff AI/LLM Engineer @ NeuralScale Labs ($220k/yr)",
    "⚡ Placed: Lead React Architect @ FinTech Unicorn (US Remote)",
    "🛡️ Placed: Senior DevOps & Security Lead @ BioHealth Cloud",
    "🚀 Placed: Go Distributed Systems Dev @ CloudVault (36-hr match)"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % livePlacements.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onQuickSearch(searchRole, searchTech);
    onSelectTab('jobs');
  };

  return (
    <section className="relative overflow-hidden bg-slate-950 text-white pt-10 pb-16 md:pt-16 md:pb-24 border-b border-slate-800">
      {/* Subtle Background Mesh Gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-slate-900/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Live Placement Ticker Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 shadow-inner text-xs text-slate-300">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-mono text-emerald-300 font-medium">{livePlacements[tickerIndex]}</span>
          </div>
        </div>

        {/* Main Hero Headline */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            We Source, Vet, & Scale <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-indigo-400 via-emerald-300 to-indigo-300 bg-clip-text text-transparent">
              Top 1% Software Teams
            </span>{' '}
            in 48 Hours.
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Eliminate traditional tech recruiting drag. NexStaff provides rigorously pre-vetted AI, Full-Stack, Backend, and DevOps engineers ready to deploy into your sprints immediately.
          </p>

          {/* Quick Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={onOpenHireWizard}
              className="flex items-center gap-2 px-6 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-xl shadow-xl shadow-indigo-600/30 hover:shadow-indigo-600/50 transition-all border border-indigo-400/30"
            >
              <Zap className="w-4 h-4 text-emerald-300" />
              <span>Hire Top Engineers</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>

            <button
              onClick={() => onSelectTab('jobs')}
              className="flex items-center gap-2 px-5 py-3.5 bg-slate-900 hover:bg-slate-800 text-slate-200 text-sm font-medium rounded-xl border border-slate-700/80 transition-all"
            >
              <Code2 className="w-4 h-4 text-indigo-400" />
              <span>Explore 50+ Open Roles</span>
            </button>

            <button
              onClick={() => onSelectTab('calculator')}
              className="flex items-center gap-2 px-5 py-3.5 bg-slate-900/80 hover:bg-slate-800 text-slate-300 text-sm font-medium rounded-xl border border-slate-800 transition-all"
            >
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <span>Estimate Team Cost</span>
            </button>
          </div>
        </div>

        {/* Search Bar Box */}
        <div className="mt-10 max-w-3xl mx-auto">
          <form onSubmit={handleSearchSubmit} className="bg-slate-900/90 p-3 sm:p-4 rounded-2xl border border-slate-800 shadow-2xl backdrop-blur-xl flex flex-col md:flex-row gap-3">
            <div className="flex-1 flex items-center gap-2 bg-slate-950 px-3.5 py-2.5 rounded-xl border border-slate-800 focus-within:border-indigo-500 transition-colors">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="text"
                placeholder="Role (e.g. Full Stack, AI Engineer, DevOps)"
                value={searchRole}
                onChange={(e) => setSearchRole(e.target.value)}
                className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
              />
            </div>

            <div className="flex-1 flex items-center gap-2 bg-slate-950 px-3.5 py-2.5 rounded-xl border border-slate-800 focus-within:border-indigo-500 transition-colors">
              <Terminal className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="text"
                placeholder="Tech Stack (e.g. React, Python, Go, AWS)"
                value={searchTech}
                onChange={(e) => setSearchTech(e.target.value)}
                className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-bold text-xs sm:text-sm rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5 shrink-0"
            >
              <span>Find Talent</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Tag Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-3 text-xs text-slate-400">
            <span className="font-mono text-slate-500">Popular Tech Stacks:</span>
            {['React / Next.js', 'Python & AI/LLM', 'Go Microservices', 'Kubernetes / AWS', 'iOS Swift'].map((tag) => (
              <button
                key={tag}
                onClick={() => {
                  setSearchTech(tag.split(' ')[0]);
                  onQuickSearch('', tag.split(' ')[0]);
                  onSelectTab('jobs');
                }}
                className="px-2.5 py-1 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
          <div className="bg-slate-900/60 p-4 sm:p-5 rounded-2xl border border-slate-800/80 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">48 Hours</div>
                <div className="text-xs text-slate-400 font-medium">Average Match Time</div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/60 p-4 sm:p-5 rounded-2xl border border-slate-800/80 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">98.4%</div>
                <div className="text-xs text-slate-400 font-medium">12-Mo Retention Rate</div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/60 p-4 sm:p-5 rounded-2xl border border-slate-800/80 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">500+</div>
                <div className="text-xs text-slate-400 font-medium">Senior Tech Placements</div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/60 p-4 sm:p-5 rounded-2xl border border-slate-800/80 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">$45M+</div>
                <div className="text-xs text-slate-400 font-medium">Client Payroll Saved</div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Logos Strip */}
        <div className="mt-12 pt-8 border-t border-slate-800/60 text-center">
          <p className="text-xs uppercase font-semibold tracking-widest text-slate-400 mb-5">
            Trusted by Engineering Leaders at High-Growth Unicorns & Enterprises
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 opacity-80 grayscale hover:grayscale-0 transition-all">
            {['ApexFinTech', 'NeuralScale AI', 'CloudVault', 'BioHealth Cloud', 'OmniPay', 'LogiX Global'].map((company, idx) => (
              <div key={idx} className="flex items-center gap-2 text-slate-300 text-sm font-bold tracking-tight">
                <div className="w-6 h-6 rounded-md bg-slate-800 flex items-center justify-center text-xs font-mono text-indigo-400">
                  {company[0]}
                </div>
                <span>{company}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
