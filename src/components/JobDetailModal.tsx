import React, { useState } from 'react';
import { JobListing } from '../types';
import { 
  X, 
  MapPin, 
  DollarSign, 
  Clock, 
  Building2, 
  ShieldCheck, 
  Upload, 
  CheckCircle, 
  Send, 
  FileText, 
  AlertCircle,
  Briefcase,
  Star,
  Users
} from 'lucide-react';

interface JobDetailModalProps {
  job: JobListing;
  onClose: () => void;
  isBookmarked: boolean;
  onToggleBookmark: (jobId: string) => void;
  onAppliedSuccess?: (jobId: string) => void;
}

export const JobDetailModal: React.FC<JobDetailModalProps> = ({
  job,
  onClose,
  isBookmarked,
  onToggleBookmark,
  onAppliedSuccess
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'apply'>('overview');
  
  // Application Form State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [yearsExp, setYearsExp] = useState('6');
  const [coverNote, setCoverNote] = useState('');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setUploadedFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFile(e.target.files[0]);
    }
  };

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      if (onAppliedSuccess) {
        onAppliedSuccess(job.id);
      }
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div 
        className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-8 text-slate-100 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-6 bg-slate-950/80 border-b border-slate-800 flex items-start justify-between gap-4 sticky top-0 z-10">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-2xl shrink-0">
              {job.companyLogo}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-medium">
                  {job.companyTier}
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 font-medium">
                  {job.engagementType}
                </span>
                {job.urgent && (
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold uppercase tracking-wider">
                    Urgent Need
                  </span>
                )}
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">{job.title}</h2>
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 mt-2">
                <span className="flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5 text-indigo-400" />
                  {job.companyName}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  {job.location}
                </span>
                <span className="flex items-center gap-1 text-emerald-400 font-semibold font-mono">
                  <DollarSign className="w-3.5 h-3.5" />
                  ${job.salaryMin.toLocaleString()} - ${job.salaryMax.toLocaleString()} / yr
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleBookmark(job.id)}
              className={`p-2 rounded-lg border text-xs font-medium transition-colors ${
                isBookmarked 
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' 
                  : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
              }`}
              title={isBookmarked ? 'Saved Job' : 'Save Job'}
            >
              <Star className={`w-4 h-4 ${isBookmarked ? 'fill-amber-300' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Tab Controls */}
        <div className="flex border-b border-slate-800 bg-slate-950/40 px-6 pt-3">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-3 px-4 text-sm font-semibold border-b-2 transition-all ${
              activeTab === 'overview'
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Job Specs & Requirements
          </button>
          <button
            onClick={() => setActiveTab('apply')}
            className={`pb-3 px-4 text-sm font-semibold border-b-2 transition-all flex items-center gap-1.5 ${
              activeTab === 'apply'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>Instant Application</span>
            {submitted && <CheckCircle className="w-4 h-4 text-emerald-400" />}
          </button>
        </div>

        {/* Modal Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {activeTab === 'overview' ? (
            <div className="space-y-6">
              {/* Vetting Bar Highlight */}
              <div className="p-4 rounded-xl bg-indigo-950/40 border border-indigo-500/30 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-6 h-6 text-indigo-400 shrink-0" />
                  <div>
                    <h4 className="text-sm font-semibold text-indigo-200">NexStaff Vetting Requirement</h4>
                    <p className="text-xs text-slate-300">
                      Candidates require a minimum NexStaff Technical Rating of <strong className="text-emerald-400">{job.vettingScoreRequired}/100</strong>. Automated testing available upon application.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveTab('apply')}
                  className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-lg shrink-0 transition-all shadow-md"
                >
                  Apply Now
                </button>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-2">Role Overview</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{job.description}</p>
              </div>

              {/* Tech Stack Badges */}
              <div>
                <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-3">Required Tech Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {job.techStack.map((tech) => (
                    <span 
                      key={tech}
                      className="px-3 py-1 rounded-lg bg-slate-800 text-slate-200 text-xs font-mono font-medium border border-slate-700/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Responsibilities */}
              <div>
                <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-3">Key Responsibilities</h3>
                <ul className="space-y-2">
                  {job.responsibilities.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-slate-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Requirements */}
              <div>
                <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-3">Qualifications & Experience</h3>
                <ul className="space-y-2">
                  {job.requirements.map((req, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-slate-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Interview Process Steps */}
              <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Fast-Track Hiring Timeline</h3>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                    <span className="text-indigo-400 font-mono font-bold block mb-1">Step 1</span>
                    <span className="font-semibold text-slate-200">Instant Application</span>
                    <p className="text-[11px] text-slate-400 mt-0.5">Resume & portfolio submission</p>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                    <span className="text-indigo-400 font-mono font-bold block mb-1">Step 2</span>
                    <span className="font-semibold text-slate-200">Technical Code Test</span>
                    <p className="text-[11px] text-slate-400 mt-0.5">Automated 60-min challenge</p>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                    <span className="text-indigo-400 font-mono font-bold block mb-1">Step 3</span>
                    <span className="font-semibold text-slate-200">NexStaff Pairing</span>
                    <p className="text-[11px] text-slate-400 mt-0.5">Live code review & architecture</p>
                  </div>
                  <div className="p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30">
                    <span className="text-emerald-400 font-mono font-bold block mb-1">Step 4</span>
                    <span className="font-semibold text-emerald-200">Client Match</span>
                    <p className="text-[11px] text-slate-300 mt-0.5">Final 45-min team intro</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Application Form Tab */
            <div className="space-y-6 max-w-2xl mx-auto py-2">
              {submitted ? (
                <div className="p-8 text-center bg-emerald-950/30 border border-emerald-500/30 rounded-2xl space-y-4">
                  <div className="w-16 h-16 bg-emerald-500/20 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto text-emerald-400">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Application Received!</h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto">
                    Thank you, <strong className="text-emerald-300">{fullName || 'Candidate'}</strong>. Your profile has been queued for <strong className="text-white">{job.title}</strong> at {job.companyName}.
                  </p>
                  <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 text-left text-xs space-y-2">
                    <div className="font-semibold text-indigo-300">What happens next?</div>
                    <p className="text-slate-400">1. Our technical talent partner will review your code repositories within 12 hours.</p>
                    <p className="text-slate-400">2. You will receive an email invitation for the NexStaff Code Challenge link.</p>
                    <p className="text-slate-400">3. Track your status in real-time inside the <strong>Candidate Portal</strong>.</p>
                  </div>
                  <button
                    onClick={onClose}
                    className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl transition-all"
                  >
                    Close Window
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitApplication} className="space-y-4">
                  <div className="text-center mb-4">
                    <h3 className="text-lg font-bold text-white">Apply for {job.title}</h3>
                    <p className="text-xs text-slate-400">Direct fast-track application to {job.companyName}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Alex Vance"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="alex@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">GitHub / Portfolio URL</label>
                      <input
                        type="url"
                        placeholder="https://github.com/username"
                        value={githubUrl}
                        onChange={(e) => setGithubUrl(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">Years of Relevant Experience</label>
                      <select
                        value={yearsExp}
                        onChange={(e) => setYearsExp(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-indigo-500"
                      >
                        <option value="3-5">3 - 5 Years (Mid-Level)</option>
                        <option value="6-8">6 - 8 Years (Senior)</option>
                        <option value="9+">9+ Years (Staff / Principal)</option>
                      </select>
                    </div>
                  </div>

                  {/* Drag and Drop Resume Upload Box */}
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Upload Resume (PDF/DOCX) *</label>
                    <div
                      onDragEnter={handleDrag}
                      onDragLeave={handleDrag}
                      onDragOver={handleDrag}
                      onDrop={handleDrop}
                      className={`relative p-6 border-2 border-dashed rounded-2xl text-center transition-all ${
                        dragActive 
                          ? 'border-indigo-500 bg-indigo-500/10' 
                          : uploadedFile 
                            ? 'border-emerald-500/50 bg-emerald-950/20' 
                            : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                      }`}
                    >
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      {uploadedFile ? (
                        <div className="flex items-center justify-center gap-2 text-emerald-400 font-medium text-sm">
                          <FileText className="w-5 h-5" />
                          <span>{uploadedFile.name} ({(uploadedFile.size / 1024).toFixed(1)} KB)</span>
                        </div>
                      ) : (
                        <div className="space-y-1">
                          <Upload className="w-8 h-8 text-slate-400 mx-auto" />
                          <p className="text-xs font-medium text-slate-300">
                            Drag & drop your resume file here or <span className="text-indigo-400 underline">browse</span>
                          </p>
                          <p className="text-[10px] text-slate-500">Supports PDF, DOCX up to 10MB</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Highlight Key Projects or Stack Fit</label>
                    <textarea
                      rows={3}
                      placeholder="Briefly describe your expertise with required tech stack..."
                      value={coverNote}
                      onChange={(e) => setCoverNote(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>Verifying Profile & Submitting...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Fast-Track Application</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
