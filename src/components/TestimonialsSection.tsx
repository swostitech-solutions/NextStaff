import React, { useState } from 'react';
import { CLIENT_TESTIMONIALS, CASE_STUDIES } from '../data/mockData';
import { 
  Building2, 
  Quote, 
  Star, 
  TrendingUp, 
  Clock, 
  Users, 
  DollarSign, 
  Sparkles, 
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [selectedIndustry, setSelectedIndustry] = useState<string>('All');
  const [activeTab, setActiveTab] = useState<'testimonials' | 'case-studies'>('testimonials');

  const industries = ['All', 'FinTech', 'AI & Machine Learning', 'SaaS & Cloud', 'HealthTech'];

  const filteredTestimonials = CLIENT_TESTIMONIALS.filter((t) => {
    if (selectedIndustry === 'All') return true;
    return t.industry === selectedIndustry;
  });

  return (
    <section className="py-16 bg-slate-950 text-slate-100 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold mb-2">
              <Star className="w-3.5 h-3.5 fill-emerald-400" />
              <span>Proven High-Impact Placements</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Client Testimonials & Case Studies
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Read how engineering leaders at fast-scaling startups and unicorns built top-performing tech teams.
            </p>
          </div>

          {/* Toggle Tab Switcher */}
          <div className="flex items-center bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs">
            <button
              onClick={() => setActiveTab('testimonials')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                activeTab === 'testimonials'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              CTO Reviews ({CLIENT_TESTIMONIALS.length})
            </button>
            <button
              onClick={() => setActiveTab('case-studies')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                activeTab === 'case-studies'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Deep Case Studies ({CASE_STUDIES.length})
            </button>
          </div>
        </div>

        {activeTab === 'testimonials' ? (
          <div className="space-y-8">
            {/* Industry Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
              <span className="text-xs font-mono text-slate-500 mr-2">Filter by Industry:</span>
              {industries.map((ind) => (
                <button
                  key={ind}
                  onClick={() => setSelectedIndustry(ind)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    selectedIndustry === ind
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                      : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {ind}
                </button>
              ))}
            </div>

            {/* Testimonials Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredTestimonials.map((item) => (
                <div
                  key={item.id}
                  className="bg-slate-900/80 p-6 rounded-2xl border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between space-y-6 relative overflow-hidden group"
                >
                  <Quote className="w-12 h-12 text-indigo-500/10 absolute top-4 right-4 pointer-events-none group-hover:text-indigo-500/20 transition-colors" />

                  {/* Header info */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.avatarUrl}
                        alt={item.clientName}
                        className="w-12 h-12 rounded-full object-cover border-2 border-indigo-500/30 shrink-0"
                      />
                      <div>
                        <h3 className="text-base font-bold text-white">{item.clientName}</h3>
                        <p className="text-xs text-indigo-300 font-medium">{item.role}</p>
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mt-0.5">
                          <span>{item.company}</span>
                          <span>•</span>
                          <span className="text-emerald-400 font-medium">{item.industry}</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-2xl p-2 rounded-xl bg-slate-950 border border-slate-800 shrink-0">
                      {item.companyLogo}
                    </div>
                  </div>

                  {/* Quote text */}
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic">
                    "{item.quote}"
                  </p>

                  {/* Metrics Row */}
                  <div className="grid grid-cols-3 gap-2 pt-4 border-t border-slate-800/80 bg-slate-950/60 p-3 rounded-xl border">
                    <div className="text-center">
                      <div className="text-[10px] text-slate-500 uppercase font-mono">Speed</div>
                      <div className="text-xs font-bold text-emerald-400 font-mono mt-0.5">{item.metrics.timeToHireSaved}</div>
                    </div>
                    <div className="text-center border-x border-slate-800">
                      <div className="text-[10px] text-slate-500 uppercase font-mono">Capacity</div>
                      <div className="text-xs font-bold text-indigo-300 font-mono mt-0.5">{item.metrics.teamScaled}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-[10px] text-slate-500 uppercase font-mono">Cost Impact</div>
                      <div className="text-xs font-bold text-purple-300 font-mono mt-0.5">{item.metrics.costSavings}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Case Studies Tab View */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {CASE_STUDIES.map((cs) => (
              <div
                key={cs.id}
                className="bg-slate-900/90 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl flex flex-col justify-between space-y-6 p-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs px-2.5 py-1 bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 rounded-md font-mono font-medium">
                      {cs.industry}
                    </span>
                    <span className="text-xs text-emerald-400 font-mono font-bold">
                      Delivery: {cs.timeframe}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white">{cs.title}</h3>

                  <div className="space-y-3 text-xs sm:text-sm">
                    <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                      <strong className="text-red-400 block mb-1">Challenge:</strong>
                      <p className="text-slate-300">{cs.challenge}</p>
                    </div>

                    <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                      <strong className="text-indigo-400 block mb-1">NexStaff Solution:</strong>
                      <p className="text-slate-300">{cs.solution}</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Quantifiable Outcomes</h4>
                    <div className="space-y-2">
                      {cs.results.map((res, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-200">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{res}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-400">Placed Team Size: <strong className="text-white font-mono">{cs.teamSizePlaced} Engineers</strong></span>
                  <span className="text-indigo-400 font-semibold">100% Verified Impact</span>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
