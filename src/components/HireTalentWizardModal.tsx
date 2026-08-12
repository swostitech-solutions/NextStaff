import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Users, 
  Cpu, 
  Award, 
  Globe, 
  Send, 
  Building2, 
  Calendar,
  Sparkles,
  Zap
} from 'lucide-react';

interface HireTalentWizardModalProps {
  onClose: () => void;
}

export const HireTalentWizardModal: React.FC<HireTalentWizardModalProps> = ({ onClose }) => {
  const [step, setStep] = useState<number>(1);

  // Form State
  const [model, setModel] = useState<string>('Staff Augmentation');
  const [roles, setRoles] = useState<string[]>(['Frontend (React/TypeScript)']);
  const [seniority, setSeniority] = useState<string>('Senior (6+ Years)');
  const [teamSize, setTeamSize] = useState<string>('2 - 4 Developers');
  const [timeline, setTimeline] = useState<string>('Immediate (within 48 hrs)');
  
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [notes, setNotes] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const toggleRole = (r: string) => {
    setRoles((prev) => 
      prev.includes(r) ? prev.filter((item) => item !== r) : [...prev, r]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div 
        className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-8 text-slate-100 p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div>
            <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest">
              Talent Request Wizard • Step {step} of 4
            </span>
            <h2 className="text-xl font-bold text-white">Hire Top 1% Senior Engineers</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Wizard Content Steps */}
        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="py-6 space-y-6">
            
            {/* Step 1: Staffing Model */}
            {step === 1 && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-200">1. Select Staffing & Delivery Model</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { title: 'Staff Augmentation', desc: 'Individual senior developers embedded in your Slack/Jira.' },
                    { title: 'Dedicated Engineering Squad', desc: 'Managed team with Tech Lead, Devs, & QA.' },
                    { title: 'Executive Search', desc: 'CTO, VP of Eng, or Principal Architect placement.' },
                    { title: 'LATAM Nearshore Hub', desc: 'Bilingual senior developers with 100% US time overlap.' },
                  ].map((item) => (
                    <button
                      type="button"
                      key={item.title}
                      onClick={() => setModel(item.title)}
                      className={`p-4 rounded-xl border text-left transition-all ${
                        model === item.title
                          ? 'bg-indigo-600 text-white border-indigo-500 shadow-md ring-1 ring-indigo-500'
                          : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-900'
                      }`}
                    >
                      <div className="text-sm font-bold">{item.title}</div>
                      <div className="text-xs opacity-80 mt-1">{item.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Tech Stack & Seniority */}
            {step === 2 && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-200">2. Required Roles & Tech Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Frontend (React/TypeScript)',
                    'Backend (Go / Python / Rust)',
                    'AI / LLM Infrastructure',
                    'DevOps & Cloud (AWS/K8s)',
                    'Mobile (iOS Swift / React Native)',
                    'Full Stack Engineer'
                  ].map((r) => {
                    const isSelected = roles.includes(r);
                    return (
                      <button
                        type="button"
                        key={r}
                        onClick={() => toggleRole(r)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                          isSelected
                            ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold'
                            : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-900'
                        }`}
                      >
                        {r}
                      </button>
                    );
                  })}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-2">Seniority Requirement</label>
                  <select
                    value={seniority}
                    onChange={(e) => setSeniority(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-indigo-500"
                  >
                    <option value="Mid-Level (3-5 Years)">Mid-Level (3-5 Years)</option>
                    <option value="Senior (6+ Years)">Senior (6+ Years)</option>
                    <option value="Staff / Principal (9+ Years)">Staff / Principal (9+ Years)</option>
                  </select>
                </div>
              </div>
            )}

            {/* Step 3: Size & Timeline */}
            {step === 3 && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-200">3. Team Size & Hiring Timeline</h3>
                
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-2">Number of Engineers</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['1 Developer', '2 - 4 Developers', '5+ Squad'].map((sz) => (
                      <button
                        type="button"
                        key={sz}
                        onClick={() => setTeamSize(sz)}
                        className={`p-3 rounded-xl border text-xs font-bold text-center transition-all ${
                          teamSize === sz
                            ? 'bg-indigo-600 text-white border-indigo-500'
                            : 'bg-slate-950 text-slate-400 border-slate-800'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-2">Deployment Timeline</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Immediate (48 hrs)', 'Within 2 Weeks', '1 Month Notice'].map((tm) => (
                      <button
                        type="button"
                        key={tm}
                        onClick={() => setTimeline(tm)}
                        className={`p-3 rounded-xl border text-xs font-bold text-center transition-all ${
                          timeline === tm
                            ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                            : 'bg-slate-950 text-slate-400 border-slate-800'
                        }`}
                      >
                        {tm}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Contact Details */}
            {step === 4 && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-200">4. Company & Contact Details</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Company Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="ApexFinTech"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Marcus Vance (CTO)"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Work Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="marcus@company.com"
                    value={workEmail}
                    onChange={(e) => setWorkEmail(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Additional Project Context (Optional)</label>
                  <textarea
                    rows={2}
                    placeholder="Tell us about your product roadmap, current bottlenecks, or specific stack nuances..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="flex items-center gap-1 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
              ) : <div />}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  className="flex items-center gap-1.5 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-emerald-600 text-slate-950 text-xs font-extrabold rounded-xl shadow-lg"
                >
                  {isSubmitting ? (
                    <span>Processing Request...</span>
                  ) : (
                    <>
                      <Zap className="w-4 h-4" />
                      <span>Request Vetted Shortlist</span>
                    </>
                  )}
                </button>
              )}
            </div>

          </form>
        ) : (
          /* Confirmation State */
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-500/20 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto text-emerald-400">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white">Talent Request Confirmed!</h3>
            <p className="text-sm text-slate-300 max-w-md mx-auto">
              Thank you, <strong className="text-emerald-300">{contactName || 'Client'}</strong>. Our Senior Talent Partner has received your requisition for <strong className="text-white">{companyName || 'your team'}</strong>.
            </p>
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-xs text-left space-y-2">
              <div className="font-semibold text-indigo-300">Your Requisition Summary:</div>
              <p className="text-slate-400">• Model: {model}</p>
              <p className="text-slate-400">• Roles: {roles.join(', ')}</p>
              <p className="text-slate-400">• Timeline: {timeline}</p>
              <p className="text-emerald-400 font-medium">First shortlisted candidates will arrive in your email within 24 hours.</p>
            </div>
            <button
              onClick={onClose}
              className="px-6 py-2.5 bg-indigo-600 text-white text-xs font-bold rounded-xl hover:bg-indigo-500 transition-colors"
            >
              Done & Return to Site
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
