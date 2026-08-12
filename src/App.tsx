import React, { useState, useEffect } from 'react';
import { ViewMode, NavTab } from './types';
import { JOB_LISTINGS } from './data/mockData';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { JobBoard } from './components/JobBoard';
import { ServicesSection } from './components/ServicesSection';
import { VettingProcess } from './components/VettingProcess';
import { TestimonialsSection } from './components/TestimonialsSection';
import { CostCalculator } from './components/CostCalculator';
import { EmployerDashboard } from './components/EmployerDashboard';
import { CandidateDashboard } from './components/CandidateDashboard';
import { HireTalentWizardModal } from './components/HireTalentWizardModal';
import { Footer } from './components/Footer';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('website');
  const [currentTab, setCurrentTab] = useState<NavTab>('home');
  const [hireWizardOpen, setHireWizardOpen] = useState(false);
  
  // Quick Search state passed to JobBoard
  const [searchRole, setSearchRole] = useState('');
  const [searchTech, setSearchTech] = useState('');

  // Bookmarked Jobs state with localStorage persistence
  const [bookmarkedJobIds, setBookmarkedJobIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('nexstaff_bookmarked_jobs');
      return saved ? JSON.parse(saved) : ['job-1', 'job-2'];
    } catch (e) {
      return ['job-1', 'job-2'];
    }
  });

  // Applied Jobs State
  const [appliedJobIds, setAppliedJobIds] = useState<string[]>(['job-1']);

  useEffect(() => {
    try {
      localStorage.setItem('nexstaff_bookmarked_jobs', JSON.stringify(bookmarkedJobIds));
    } catch (e) {
      console.error(e);
    }
  }, [bookmarkedJobIds]);

  const handleToggleBookmark = (jobId: string) => {
    setBookmarkedJobIds((prev) =>
      prev.includes(jobId) ? prev.filter((id) => id !== jobId) : [...prev, jobId]
    );
  };

  const handleQuickSearch = (role: string, tech: string) => {
    setSearchRole(role);
    setSearchTech(tech);
  };

  const handleAppliedSuccess = (jobId: string) => {
    if (!appliedJobIds.includes(jobId)) {
      setAppliedJobIds((prev) => [...prev, jobId]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      
      {/* Global Navigation Header */}
      <Header
        currentTab={currentTab}
        onSelectTab={(tab) => {
          setCurrentTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        viewMode={viewMode}
        onChangeViewMode={(mode) => {
          setViewMode(mode);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenHireWizard={() => setHireWizardOpen(true)}
        savedJobsCount={bookmarkedJobIds.length}
      />

      {/* Main View Area with Motion Page Transitions */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          {viewMode === 'employer-dashboard' && (
            <motion.div
              key="employer-dashboard"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <EmployerDashboard onOpenHireWizard={() => setHireWizardOpen(true)} />
            </motion.div>
          )}

          {viewMode === 'candidate-dashboard' && (
            <motion.div
              key="candidate-dashboard"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <CandidateDashboard
                onSelectTab={(tab) => {
                  setViewMode('website');
                  setCurrentTab(tab as NavTab);
                }}
                appliedJobIds={appliedJobIds}
              />
            </motion.div>
          )}

          {viewMode === 'website' && (
            <motion.div
              key={`website-${currentTab}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              {currentTab === 'home' && (
                <>
                  <Hero
                    onSelectTab={(tab) => setCurrentTab(tab)}
                    onOpenHireWizard={() => setHireWizardOpen(true)}
                    onQuickSearch={handleQuickSearch}
                  />
                  <ServicesSection onOpenHireWizard={() => setHireWizardOpen(true)} />
                  <VettingProcess />
                  <JobBoard
                    jobsList={JOB_LISTINGS}
                    bookmarkedJobIds={bookmarkedJobIds}
                    onToggleBookmark={handleToggleBookmark}
                    initialSearchRole={searchRole}
                    initialSearchTech={searchTech}
                    appliedJobIds={appliedJobIds}
                    onAppliedSuccess={handleAppliedSuccess}
                  />
                  <TestimonialsSection />
                  <CostCalculator onOpenHireWizard={() => setHireWizardOpen(true)} />
                </>
              )}

              {currentTab === 'jobs' && (
                <JobBoard
                  jobsList={JOB_LISTINGS}
                  bookmarkedJobIds={bookmarkedJobIds}
                  onToggleBookmark={handleToggleBookmark}
                  initialSearchRole={searchRole}
                  initialSearchTech={searchTech}
                  appliedJobIds={appliedJobIds}
                  onAppliedSuccess={handleAppliedSuccess}
                />
              )}

              {currentTab === 'services' && (
                <ServicesSection onOpenHireWizard={() => setHireWizardOpen(true)} />
              )}

              {currentTab === 'vetting' && (
                <VettingProcess />
              )}

              {currentTab === 'testimonials' && (
                <TestimonialsSection />
              )}

              {currentTab === 'calculator' && (
                <CostCalculator onOpenHireWizard={() => setHireWizardOpen(true)} />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Global Footer */}
      <Footer
        onSelectTab={(tab) => {
          setViewMode('website');
          setCurrentTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenHireWizard={() => setHireWizardOpen(true)}
      />

      {/* Hire Talent Wizard Modal */}
      {hireWizardOpen && (
        <HireTalentWizardModal onClose={() => setHireWizardOpen(false)} />
      )}

    </div>
  );
}
