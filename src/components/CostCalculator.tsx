import React, { useState, useMemo } from 'react';
import { 
  Calculator, 
  DollarSign, 
  Clock, 
  TrendingUp, 
  ShieldCheck, 
  ArrowRight, 
  Building2, 
  CheckCircle2, 
  Sparkles,
  Zap,
  Users
} from 'lucide-react';

interface CostCalculatorProps {
  onOpenHireWizard: () => void;
}

export const CostCalculator: React.FC<CostCalculatorProps> = ({ onOpenHireWizard }) => {
  const [engineerCount, setEngineerCount] = useState<number>(3);
  const [seniority, setSeniority] = useState<'mid' | 'senior' | 'staff'>('senior');
  const [region, setRegion] = useState<'us-remote' | 'latam' | 'offshore'>('latam');
  const [engagement, setEngagement] = useState<'contract' | 'direct-hire'>('contract');

  // Base monthly cost estimates per developer
  const baseMonthlyCosts = {
    mid: {
      'us-remote': 13500,
      'latam': 8500,
      'offshore': 6500,
    },
    senior: {
      'us-remote': 17500,
      'latam': 11500,
      'offshore': 8500,
    },
    staff: {
      'us-remote': 22500,
      'latam': 15500,
      'offshore': 11500,
    }
  };

  // Traditional US Agency cost benchmark (includes 25% recruiter placement fee + 30% employment overhead)
  const traditionalInHouseBenchmark = {
    mid: 21000,
    senior: 28000,
    staff: 36000,
  };

  const nexstaffPerDevMonthly = baseMonthlyCosts[seniority][region];
  const totalNexstaffMonthly = nexstaffPerDevMonthly * engineerCount;
  const totalInHouseMonthly = traditionalInHouseBenchmark[seniority] * engineerCount;

  const monthlySavings = Math.max(0, totalInHouseMonthly - totalNexstaffMonthly);
  const annualSavings = monthlySavings * 12;

  return (
    <section className="py-16 bg-slate-950 text-slate-100 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold">
            <Calculator className="w-3.5 h-3.5 text-emerald-400" />
            <span>Interactive ROI & Budget Estimator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Software Staffing Cost Savings Calculator
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            Compare traditional in-house tech recruiting fees against NexStaff pre-vetted remote engineering models.
          </p>
        </div>

        {/* Calculator Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-slate-900/90 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-2xl">
          
          {/* Left Controls Column */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Control 1: Quantity of Engineers */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-indigo-400" />
                  <span>Number of Engineers Needed:</span>
                </label>
                <span className="text-sm font-extrabold text-emerald-400 font-mono bg-emerald-950 px-3 py-1 rounded-lg border border-emerald-500/30">
                  {engineerCount} {engineerCount === 1 ? 'Engineer' : 'Engineers'}
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="12"
                value={engineerCount}
                onChange={(e) => setEngineerCount(Number(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-mono mt-1">
                <span>1 Dev</span>
                <span>5 Devs (Squad)</span>
                <span>12 Devs (Org)</span>
              </div>
            </div>

            {/* Control 2: Seniority Level */}
            <div>
              <label className="block text-xs font-bold text-slate-200 uppercase tracking-wider mb-2">
                Seniority Level Required
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'mid', label: 'Mid-Level', desc: '3-5 Yrs Exp' },
                  { id: 'senior', label: 'Senior Dev', desc: '6-8 Yrs Exp' },
                  { id: 'staff', label: 'Staff / Lead', desc: '9+ Yrs Exp' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSeniority(item.id as any)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      seniority === item.id
                        ? 'bg-indigo-600 text-white border-indigo-500 shadow-md'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-900 hover:text-slate-200'
                    }`}
                  >
                    <div className="text-xs font-bold">{item.label}</div>
                    <div className="text-[10px] opacity-80 font-mono">{item.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Control 3: Region Sourcing */}
            <div>
              <label className="block text-xs font-bold text-slate-200 uppercase tracking-wider mb-2">
                Talent Sourcing Region
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'us-remote', label: 'US Remote', badge: 'EST/PST' },
                  { id: 'latam', label: 'LATAM Nearshore', badge: '100% US Overlap' },
                  { id: 'offshore', label: 'EMEA / Offshore', badge: 'Max Savings' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setRegion(item.id as any)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      region === item.id
                        ? 'bg-emerald-600 text-slate-950 font-bold border-emerald-500 shadow-md'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-900 hover:text-slate-200'
                    }`}
                  >
                    <div className="text-xs font-bold">{item.label}</div>
                    <div className="text-[10px] opacity-80 font-mono">{item.badge}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Feature Checklist */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
              <div className="font-semibold text-indigo-300 mb-1">Included in NexStaff Flat Rate:</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Full 4-Stage Vetting Included</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Zero Agency Placement Overhead</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>International Payroll & Tax Handled</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>14-Day Risk-Free Trial Guarantee</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Results & Comparison Box */}
          <div className="lg:col-span-5 bg-slate-950 p-6 rounded-2xl border border-slate-800/80 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-mono font-bold block">
                Estimated Monthly Investment
              </span>

              {/* Monthly Cost Numbers */}
              <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-2">
                <div className="flex justify-between items-center text-xs text-slate-400">
                  <span>NexStaff Managed Total:</span>
                  <span className="text-lg font-extrabold text-white font-mono">
                    ${totalNexstaffMonthly.toLocaleString()}<span className="text-xs text-slate-400 font-normal">/mo</span>
                  </span>
                </div>

                <div className="flex justify-between items-center text-xs text-slate-500 border-t border-slate-800 pt-2">
                  <span>Traditional US Agency Benchmark:</span>
                  <span className="line-through font-mono">${totalInHouseMonthly.toLocaleString()}/mo</span>
                </div>
              </div>

              {/* Highlight Savings Box */}
              <div className="p-4 bg-emerald-950/40 border border-emerald-500/40 rounded-xl space-y-1 text-center">
                <span className="text-[11px] font-bold text-emerald-300 uppercase tracking-wider block">
                  Estimated Net Annual Savings
                </span>
                <div className="text-3xl font-extrabold text-emerald-400 font-mono">
                  ${annualSavings.toLocaleString()}
                </div>
                <p className="text-[11px] text-slate-300">
                  Saves ~{Math.round((monthlySavings / totalInHouseMonthly) * 100)}% compared to traditional recruiter overhead.
                </p>
              </div>

              {/* Time to Hire comparison */}
              <div className="grid grid-cols-2 gap-2 text-center text-xs">
                <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                  <span className="text-slate-500 text-[10px] block font-mono">TRADITIONAL HIRE</span>
                  <span className="text-red-400 font-bold font-mono text-sm">45 Days Avg</span>
                </div>
                <div className="p-3 bg-indigo-950/60 rounded-lg border border-indigo-500/30">
                  <span className="text-indigo-300 text-[10px] block font-mono">NEXSTAFF MATCH</span>
                  <span className="text-emerald-400 font-bold font-mono text-sm">48 Hours</span>
                </div>
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={onOpenHireWizard}
              className="w-full py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-extrabold text-xs rounded-xl transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2"
            >
              <Zap className="w-4 h-4" />
              <span>Lock In Custom Proposal Quote</span>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
