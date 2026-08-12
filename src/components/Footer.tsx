import React from 'react';
import { NavTab } from '../types';
import { 
  Code2, 
  MapPin, 
  Mail, 
  ShieldCheck, 
  Globe, 
  ArrowRight,
  Github,
  Linkedin,
  Twitter
} from 'lucide-react';

interface FooterProps {
  onSelectTab: (tab: NavTab) => void;
  onOpenHireWizard: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectTab, onOpenHireWizard }) => {
  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-800">
      
      {/* Top Footer Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Brand info */}
        <div className="md:col-span-4 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-emerald-500 p-0.5 shadow-md">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Code2 className="w-4 h-4 text-indigo-400" />
              </div>
            </div>
            <span className="text-lg font-bold text-white tracking-tight font-mono">NexStaff Tech</span>
          </div>

          <p className="text-slate-400 leading-relaxed max-w-sm">
            Top 1% Software Staffing & Recruitment agency. Sourcing, vetting, and deploying high-impact AI, Full-Stack, Backend, and DevOps developers in 48 hours.
          </p>

          <div className="flex items-center gap-3 pt-2 text-slate-400">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-900 hover:text-white hover:bg-slate-800 transition-colors">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-900 hover:text-white hover:bg-slate-800 transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-900 hover:text-white hover:bg-slate-800 transition-colors">
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Navigation Column */}
        <div className="md:col-span-2 space-y-3">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">Navigation</h4>
          <ul className="space-y-2">
            <li>
              <button onClick={() => onSelectTab('home')} className="hover:text-white transition-colors">
                Overview & Metrics
              </button>
            </li>
            <li>
              <button onClick={() => onSelectTab('jobs')} className="hover:text-white transition-colors">
                Interactive Job Board
              </button>
            </li>
            <li>
              <button onClick={() => onSelectTab('services')} className="hover:text-white transition-colors">
                Staffing Models
              </button>
            </li>
            <li>
              <button onClick={() => onSelectTab('vetting')} className="hover:text-white transition-colors">
                Vetting Pipeline
              </button>
            </li>
            <li>
              <button onClick={() => onSelectTab('testimonials')} className="hover:text-white transition-colors">
                Client Case Studies
              </button>
            </li>
            <li>
              <button onClick={() => onSelectTab('calculator')} className="hover:text-white transition-colors">
                Cost Savings Calculator
              </button>
            </li>
          </ul>
        </div>

        {/* Global Hubs */}
        <div className="md:col-span-3 space-y-3">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">Global Talent Hubs</h4>
          <ul className="space-y-2 text-slate-400">
            <li className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-indigo-400" />
              <span>San Francisco (HQ) • 100 Pine Street</span>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-indigo-400" />
              <span>New York City • Tech Square</span>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span>LATAM Hub • São Paulo & Medellín</span>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-purple-400" />
              <span>EMEA Hub • London & Warsaw</span>
            </li>
          </ul>
        </div>

        {/* Tech Trends Newsletter */}
        <div className="md:col-span-3 space-y-3">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">Engineering Salary Reports</h4>
          <p className="text-slate-400">
            Subscribe for quarterly software compensation benchmarks, AI hiring trends, and remote talent insights.
          </p>
          <div className="flex items-center gap-1.5 bg-slate-900 p-1 rounded-xl border border-slate-800">
            <input
              type="email"
              placeholder="cto@company.com"
              className="w-full bg-transparent px-2.5 py-1 text-xs text-white placeholder-slate-500 focus:outline-none"
            />
            <button
              onClick={() => alert('Subscribed to NexStaff Tech Salary & Hiring Trends Report!')}
              className="p-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors shrink-0"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-900 bg-slate-950 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <div>
            © 2026 NexStaff Tech Services Inc. All Rights Reserved. Top 1% Verified Developer Network.
          </div>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-300 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer">SOC2 Type II Certified</span>
          </div>
        </div>
      </div>

    </footer>
  );
};
