export type ViewMode = 'website' | 'employer-dashboard' | 'candidate-dashboard';

export type NavTab = 'home' | 'jobs' | 'services' | 'vetting' | 'testimonials' | 'calculator';

export type JobCategory = 'Frontend' | 'Backend' | 'AI / Machine Learning' | 'DevOps & Cloud' | 'Mobile' | 'Full Stack' | 'Data Engineering' | 'Cybersecurity';

export type EngagementType = 'Full-Time Contract' | 'Direct Hire' | 'Contract-to-Hire' | 'Fractional Lead';

export type LocationType = 'US Remote' | 'LATAM Remote' | 'EMEA Remote' | 'Hybrid (SF/NYC)';

export interface JobListing {
  id: string;
  title: string;
  category: JobCategory;
  engagementType: EngagementType;
  location: LocationType;
  salaryMin: number;
  salaryMax: number;
  rateHourly?: string;
  experienceLevel: 'Mid-Level' | 'Senior' | 'Staff / Principal' | 'Engineering Lead';
  companyName: string;
  companyLogo: string;
  companyTier: 'Series B Startup' | 'FinTech Unicorn' | 'Enterprise AI' | 'HealthTech Pioneer' | 'SaaS Scaleup';
  description: string;
  responsibilities: string[];
  requirements: string[];
  techStack: string[];
  featured?: boolean;
  urgent?: boolean;
  postedDate: string;
  applicantsCount: number;
  vettingScoreRequired: number;
}

export interface ClientTestimonial {
  id: string;
  clientName: string;
  role: string;
  company: string;
  companyLogo: string;
  avatarUrl: string;
  industry: 'FinTech' | 'AI & Machine Learning' | 'SaaS & Cloud' | 'HealthTech' | 'E-Commerce';
  quote: string;
  metrics: {
    timeToHireSaved: string; // e.g. "Reduced from 45 to 8 days"
    teamScaled: string; // e.g. "+18 Senior Engineers"
    costSavings: string; // e.g. "38% lower total payroll"
  };
  featuredVideo?: boolean;
}

export interface CaseStudy {
  id: string;
  title: string;
  clientName: string;
  industry: string;
  challenge: string;
  solution: string;
  results: string[];
  teamSizePlaced: number;
  timeframe: string;
  image: string;
}

export interface CandidateProfile {
  id: string;
  name: string;
  title: string;
  avatar: string;
  location: string;
  experienceYears: number;
  techStack: string[];
  vettingScore: {
    overall: number; // e.g. 96
    codeQuality: number;
    systemDesign: number;
    communication: number;
  };
  availability: 'Immediate (1-2 days)' | 'Within 2 Weeks' | '1 Month Notice';
  preferredRate: string;
  githubUrl?: string;
  linkedinUrl?: string;
  summary: string;
  status: 'Applied' | 'Vetted' | 'Interviewing' | 'Offered' | 'Hired';
  lastActivity: string;
}

export interface AppliedJobTracker {
  jobId: string;
  jobTitle: string;
  companyName: string;
  appliedDate: string;
  status: 'Application Received' | 'Technical Vetting' | 'Client Interview' | 'Offer Stage' | 'Accepted';
  nextStep: string;
}

export interface ServiceItem {
  id: string;
  iconName: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  idealFor: string;
  avgDeliveryTime: string;
}
