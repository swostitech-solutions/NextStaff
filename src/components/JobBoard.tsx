import React, { useState, useMemo } from 'react';
import { JobListing, JobCategory, EngagementType } from '../types';
import { JobDetailModal } from './JobDetailModal';
import { 
  Search, 
  Filter, 
  MapPin, 
  DollarSign, 
  Briefcase, 
  Star, 
  ShieldCheck, 
  SlidersHorizontal,
  Sparkles,
  ArrowRight,
  Bookmark,
  Building2,
  Clock,
  Layers
} from 'lucide-react';

interface JobBoardProps {
  jobsList: JobListing[];
  bookmarkedJobIds: string[];
  onToggleBookmark: (jobId: string) => void;
  initialSearchRole?: string;
  initialSearchTech?: string;
  appliedJobIds: string[];
  onAppliedSuccess: (jobId: string) => void;
}

export const JobBoard: React.FC<JobBoardProps> = ({
  jobsList,
  bookmarkedJobIds,
  onToggleBookmark,
  initialSearchRole = '',
  initialSearchTech = '',
  appliedJobIds,
  onAppliedSuccess
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedEngagement, setSelectedEngagement] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>(initialSearchRole || initialSearchTech || '');
  const [minSalaryFilter, setMinSalaryFilter] = useState<number>(100000);
  const [onlySaved, setOnlySaved] = useState<boolean>(false);
  const [selectedJob, setSelectedJob] = useState<JobListing | null>(null);

  const categories = [
    'All',
    'AI / Machine Learning',
    'Frontend',
    'Backend',
    'DevOps & Cloud',
    'Mobile',
    'Full Stack',
    'Data Engineering',
    'Cybersecurity'
  ];

  const engagementTypes = [
    'All',
    'Full-Time Contract',
    'Direct Hire',
    'Contract-to-Hire',
    'Fractional Lead'
  ];

  const filteredJobs = useMemo(() => {
    return jobsList.filter((job) => {
      // Category match
      if (selectedCategory !== 'All' && job.category !== selectedCategory) {
        return false;
      }
      // Engagement match
      if (selectedEngagement !== 'All' && job.engagementType !== selectedEngagement) {
        return false;
      }
      // Salary match
      if (job.salaryMin < minSalaryFilter) {
        return false;
      }
      // Only saved match
      if (onlySaved && !bookmarkedJobIds.includes(job.id)) {
        return false;
      }
      // Search query match
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = job.title.toLowerCase().includes(q);
        const matchesCompany = job.companyName.toLowerCase().includes(q);
        const matchesTech = job.techStack.some((t) => t.toLowerCase().includes(q));
        const matchesDesc = job.description.toLowerCase().includes(q);
        return matchesTitle || matchesCompany || matchesTech || matchesDesc;
      }
      return true;
    });
  }, [jobsList, selectedCategory, selectedEngagement, minSalaryFilter, onlySaved, bookmarkedJobIds, searchQuery]);

  return (
    <section className="py-12 bg-slate-950 text-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Section Title Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800/80 pb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold mb-2">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Verified Direct-Hire & Contract Requisitions</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Interactive Job & Talent Marketplace
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Browse pre-vetted tech opportunities or filter by stack, salary, and engagement model.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setOnlySaved(!onlySaved)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                onlySaved
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${onlySaved ? 'fill-amber-300' : ''}`} />
              <span>Saved Roles ({bookmarkedJobIds.length})</span>
            </button>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-4 shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* Search Input */}
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Filter by role, company, or tech stack (e.g. React, Python, CUDA)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            {/* Engagement Filter Dropdown */}
            <div className="md:col-span-3">
              <select
                value={selectedEngagement}
                onChange={(e) => setSelectedEngagement(e.target.value)}
                className="w-full py-2.5 px-3.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="All">All Engagement Types</option>
                {engagementTypes.slice(1).map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            {/* Salary Range Slider */}
            <div className="md:col-span-4 bg-slate-950 px-3.5 py-2 rounded-xl border border-slate-800 flex flex-col justify-center">
              <div className="flex justify-between items-center text-xs text-slate-400 mb-1">
                <span>Min Salary Floor:</span>
                <span className="font-mono font-bold text-emerald-400">${minSalaryFilter.toLocaleString()}/yr</span>
              </div>
              <input
                type="range"
                min="100000"
                max="200000"
                step="10000"
                value={minSalaryFilter}
                onChange={(e) => setMinSalaryFilter(Number(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer"
              />
            </div>
          </div>

          {/* Category Tabs Strip */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-2 no-scrollbar border-t border-slate-800/80">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                    : 'bg-slate-950 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results Counter Bar */}
        <div className="flex items-center justify-between text-xs text-slate-400 font-medium px-1">
          <span>Showing <strong className="text-white">{filteredJobs.length}</strong> available senior engineering positions</span>
          {onlySaved && <span className="text-amber-400 font-mono">Filtering by Bookmarked Jobs</span>}
        </div>

        {/* Job Cards Grid */}
        {filteredJobs.length === 0 ? (
          <div className="p-12 text-center bg-slate-900/50 rounded-2xl border border-slate-800 space-y-3">
            <Briefcase className="w-10 h-10 text-slate-500 mx-auto" />
            <h3 className="text-base font-bold text-white">No Matching Requisitions Found</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              Try adjusting your search criteria, lowering the salary floor, or exploring all technical categories.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSelectedEngagement('All');
                setSearchQuery('');
                setMinSalaryFilter(100000);
                setOnlySaved(false);
              }}
              className="px-4 py-2 bg-indigo-600 text-white text-xs font-semibold rounded-lg hover:bg-indigo-500 transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredJobs.map((job) => {
              const isSaved = bookmarkedJobIds.includes(job.id);
              const isApplied = appliedJobIds.includes(job.id);

              return (
                <div
                  key={job.id}
                  className="bg-slate-900/80 hover:bg-slate-900 p-5 rounded-2xl border border-slate-800/80 hover:border-slate-700 transition-all flex flex-col justify-between space-y-4 group relative"
                >
                  {/* Card Header Top */}
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-xl shrink-0 group-hover:border-indigo-500/50 transition-colors">
                          {job.companyLogo}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-indigo-400">{job.companyName}</span>
                            <span className="text-[10px] px-2 py-0.2 rounded bg-slate-800 text-slate-300 font-mono">
                              {job.companyTier}
                            </span>
                          </div>
                          <h3 className="text-base font-bold text-white group-hover:text-indigo-300 transition-colors">
                            {job.title}
                          </h3>
                        </div>
                      </div>

                      <button
                        onClick={() => onToggleBookmark(job.id)}
                        className={`p-2 rounded-lg border text-xs transition-colors shrink-0 ${
                          isSaved 
                            ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' 
                            : 'bg-slate-950 text-slate-500 border-slate-800 hover:text-slate-200'
                        }`}
                        title={isSaved ? 'Remove Bookmark' : 'Save Job'}
                      >
                        <Star className={`w-4 h-4 ${isSaved ? 'fill-amber-300' : ''}`} />
                      </button>
                    </div>

                    <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed pt-1">
                      {job.description}
                    </p>
                  </div>

                  {/* Badges Info */}
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800 text-slate-300 font-medium flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-emerald-400" />
                      {job.location}
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800 text-slate-300 font-medium flex items-center gap-1">
                      <Briefcase className="w-3 h-3 text-indigo-400" />
                      {job.engagementType}
                    </span>
                    {job.urgent && (
                      <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold uppercase">
                        Urgent
                      </span>
                    )}
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {job.techStack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-slate-950 text-slate-400 text-[11px] font-mono border border-slate-800"
                      >
                        {tech}
                      </span>
                    ))}
                    {job.techStack.length > 5 && (
                      <span className="px-2 py-0.5 rounded bg-slate-950 text-slate-500 text-[11px] font-mono border border-slate-800">
                        +{job.techStack.length - 5}
                      </span>
                    )}
                  </div>

                  {/* Card Footer Bottom */}
                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                    <div>
                      <div className="text-sm font-bold text-emerald-400 font-mono">
                        ${job.salaryMin.toLocaleString()} - ${job.salaryMax.toLocaleString()} / yr
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono">
                        {job.rateHourly ? `Hourly Equivalent: ${job.rateHourly}` : `Posted ${job.postedDate}`}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {isApplied ? (
                        <span className="px-3 py-1.5 rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-500/30 text-xs font-semibold">
                          Applied
                        </span>
                      ) : (
                        <button
                          onClick={() => setSelectedJob(job)}
                          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl transition-all shadow-md flex items-center gap-1"
                        >
                          <span>View & Apply</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Modal display when a job is clicked */}
        {selectedJob && (
          <JobDetailModal
            job={selectedJob}
            onClose={() => setSelectedJob(null)}
            isBookmarked={bookmarkedJobIds.includes(selectedJob.id)}
            onToggleBookmark={onToggleBookmark}
            onAppliedSuccess={onAppliedSuccess}
          />
        )}
      </div>
    </section>
  );
};
