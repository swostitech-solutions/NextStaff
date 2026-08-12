import React, { useState } from 'react';
import { SERVICES_LIST } from '../data/mockData';
import { 
  Users, 
  Cpu, 
  Award, 
  Globe, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck,
  Zap
} from 'lucide-react';

interface ServicesSectionProps {
  onOpenHireWizard: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenHireWizard }) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(SERVICES_LIST[0].id);

  const getIcon = (name: string) => {
    switch (name) {
      case 'Users': return <Users className="w-6 h-6 text-indigo-400" />;
      case 'Cpu': return <Cpu className="w-6 h-6 text-emerald-400" />;
      case 'Award': return <Award className="w-6 h-6 text-purple-400" />;
      case 'Globe': return <Globe className="w-6 h-6 text-amber-400" />;
      default: return <Users className="w-6 h-6 text-indigo-400" />;
    }
  };

  const activeService = SERVICES_LIST.find((s) => s.id === selectedServiceId) || SERVICES_LIST[0];

  return (
    <section className="py-16 bg-slate-950 text-slate-100 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold">
            <Zap className="w-3.5 h-3.5" />
            <span>Tailored Tech Staffing & Delivery Models</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Flexible Engineering Engagement Models
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            Whether you need a single senior developer to plug into tomorrow sprint or an autonomous 10-person engineering squad, we tailor delivery to your exact roadmap velocity.
          </p>
        </div>

        {/* Services Selection Tabs / Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SERVICES_LIST.map((service) => {
            const isSelected = service.id === selectedServiceId;
            return (
              <button
                key={service.id}
                onClick={() => setSelectedServiceId(service.id)}
                className={`p-5 rounded-2xl border text-left transition-all flex flex-col justify-between space-y-4 ${
                  isSelected
                    ? 'bg-slate-900 border-indigo-500 shadow-xl shadow-indigo-500/10 ring-1 ring-indigo-500'
                    : 'bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/80'
                }`}
              >
                <div className="space-y-3">
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 w-fit">
                    {getIcon(service.iconName)}
                  </div>
                  <h3 className="text-base font-bold text-white">{service.title}</h3>
                  <p className="text-xs text-slate-400 leading-normal">{service.tagline}</p>
                </div>

                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-mono">Deployment:</span>
                  <span className="font-semibold text-emerald-400 font-mono">{service.avgDeliveryTime}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Service Detailed Focus Box */}
        <div className="bg-slate-900/90 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Detailed Description & Highlights */}
            <div className="lg:col-span-8 space-y-6">
              <div className="space-y-2">
                <span className="text-xs px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-mono font-medium">
                  Model Breakdown
                </span>
                <h3 className="text-2xl font-bold text-white">{activeService.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{activeService.description}</p>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Key Model Benefits</h4>
                <div className="space-y-2">
                  {activeService.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-indigo-400 shrink-0" />
                <div>
                  <strong className="text-white">Ideal Use Case:</strong> {activeService.idealFor}
                </div>
              </div>
            </div>

            {/* Right Column: CTA Panel */}
            <div className="lg:col-span-4 bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-5 text-center">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">Speed Guarantee</span>
                <div className="text-2xl font-extrabold text-white font-mono">{activeService.avgDeliveryTime}</div>
                <p className="text-xs text-slate-400">First shortlisted candidate profiles delivered</p>
              </div>

              <div className="p-3 bg-indigo-950/40 rounded-xl border border-indigo-500/20 text-xs text-indigo-200">
                Includes 14-Day Risk-Free Trial Period with 100% Satisfaction Guarantee.
              </div>

              <button
                onClick={onOpenHireWizard}
                className="w-full py-3 bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white font-bold text-xs rounded-xl transition-all shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2"
              >
                <span>Request {activeService.title}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
