import { JobListing, ClientTestimonial, CaseStudy, CandidateProfile, AppliedJobTracker, ServiceItem } from '../types';

export const JOB_LISTINGS: JobListing[] = [
  {
    id: 'job-1',
    title: 'Senior Staff AI / LLM Infrastructure Engineer',
    category: 'AI / Machine Learning',
    engagementType: 'Full-Time Contract',
    location: 'US Remote',
    salaryMin: 185000,
    salaryMax: 240000,
    rateHourly: '$110 - $140 / hr',
    experienceLevel: 'Staff / Principal',
    companyName: 'NeuralScale Labs',
    companyLogo: '⚡',
    companyTier: 'Enterprise AI',
    description: 'Lead the architectural design and scaling of inference pipelines processing over 50M daily requests. You will optimize GPU workloads, write custom CUDA/C++ kernels, and integrate distributed vector stores.',
    responsibilities: [
      'Architect distributed LLM serving stacks using vLLM, TensorRT-LLM, and Triton.',
      'Optimize latency and memory footprint for multi-modal model inference.',
      'Implement real-time monitoring and dynamic load balancing across multi-cloud GPU clusters.',
      'Mentor junior AI infrastructure engineers and collaborate closely with product research teams.'
    ],
    requirements: [
      '6+ years of experience in high-throughput C++/Python infrastructure software.',
      'Deep expertise with PyTorch, CUDA, Ray, Kubernetes, and distributed GPU clusters.',
      'Proven track record scaling production LLM or recommendation systems.'
    ],
    techStack: ['Python', 'PyTorch', 'CUDA', 'C++', 'Kubernetes', 'Ray', 'vLLM', 'AWS'],
    featured: true,
    urgent: true,
    postedDate: '2 hours ago',
    applicantsCount: 14,
    vettingScoreRequired: 92
  },
  {
    id: 'job-2',
    title: 'Lead React / Next.js Frontend Architect',
    category: 'Frontend',
    engagementType: 'Direct Hire',
    location: 'Hybrid (SF/NYC)',
    salaryMin: 170000,
    salaryMax: 215000,
    experienceLevel: 'Engineering Lead',
    companyName: 'ApexFinTech Global',
    companyLogo: '🏦',
    companyTier: 'FinTech Unicorn',
    description: 'Spearhead the next-generation institutional trading interface. Building low-latency canvas dashboards, real-time WebSocket state management, and design system components consumed by 120+ developers.',
    responsibilities: [
      'Design modular micro-frontend architectures with Next.js 15, React 19, and Tailwind.',
      'Achieve sub-50ms render cycles for streaming market tickers and interactive financial charts.',
      'Establish strict automated testing (Playwright, Jest) and CI/CD quality gates.'
    ],
    requirements: [
      '7+ years in modern frontend development with React, TypeScript, and state synchronization.',
      'Demonstrated experience with high-frequency rendering optimization and WebSockets.',
      'Experience building or maintaining enterprise design systems.'
    ],
    techStack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'WebSockets', 'Zustand', 'Playwright'],
    featured: true,
    urgent: false,
    postedDate: '1 day ago',
    applicantsCount: 28,
    vettingScoreRequired: 90
  },
  {
    id: 'job-3',
    title: 'Senior Distributed Systems Go / Rust Engineer',
    category: 'Backend',
    engagementType: 'Full-Time Contract',
    location: 'LATAM Remote',
    salaryMin: 140000,
    salaryMax: 180000,
    rateHourly: '$85 - $110 / hr',
    experienceLevel: 'Senior',
    companyName: 'CloudVault Systems',
    companyLogo: '🛡️',
    companyTier: 'SaaS Scaleup',
    description: 'Build mission-critical, zero-trust cloud data encryption pipelines handling petabyte-scale streaming data. Focus on high-concurrency microservices, consensus protocols, and gRPC APIs.',
    responsibilities: [
      'Design ultra-fast microservices in Go and Rust for cryptographically secure storage.',
      'Optimize Database queries (PostgreSQL, CockroachDB) and Redis cache invalidation strategies.',
      'Implement strict telemetry, tracing (OpenTelemetry), and gRPC service meshes.'
    ],
    requirements: [
      '5+ years building distributed backend services in Go or Rust.',
      'Solid foundation in distributed consensus (Raft, Paxos), network programming, and SQL tuning.',
      'Fluent written and verbal English communication.'
    ],
    techStack: ['Go', 'Rust', 'PostgreSQL', 'Docker', 'gRPC', 'Kafka', 'Redis'],
    featured: false,
    urgent: true,
    postedDate: '3 days ago',
    applicantsCount: 19,
    vettingScoreRequired: 88
  },
  {
    id: 'job-4',
    title: 'DevOps & Platform Engineering Specialist',
    category: 'DevOps & Cloud',
    engagementType: 'Contract-to-Hire',
    location: 'US Remote',
    salaryMin: 155000,
    salaryMax: 195000,
    rateHourly: '$90 - $115 / hr',
    experienceLevel: 'Senior',
    companyName: 'BioHealth Cloud',
    companyLogo: '🧬',
    companyTier: 'HealthTech Pioneer',
    description: 'Automate multi-region HIPAA-compliant Kubernetes infrastructure using Terraform, GitOps (ArgoCD), and automated SOC2 policy compliance tooling.',
    responsibilities: [
      'Manage multi-cluster EKS/GKE deployments using Helm, Terraform, and Crossplane.',
      'Enforce Infrastructure as Code standards, automated blue/green deployments, and zero-downtime database migrations.',
      'Build automated security scanning into GitHub Actions workflows.'
    ],
    requirements: [
      '5+ years in DevOps/SRE roles managing production cloud platforms on AWS or GCP.',
      'Expertise in Terraform, Kubernetes, Helm, Prometheus/Grafana, and CI/CD pipelines.',
      'Knowledge of healthcare compliance (HIPAA, SOC2) is a strong plus.'
    ],
    techStack: ['Kubernetes', 'AWS', 'Terraform', 'ArgoCD', 'Prometheus', 'Datadog', 'Python', 'Bash'],
    featured: false,
    urgent: false,
    postedDate: '4 days ago',
    applicantsCount: 31,
    vettingScoreRequired: 86
  },
  {
    id: 'job-5',
    title: 'Senior iOS Swift / SwiftUI Engineer',
    category: 'Mobile',
    engagementType: 'Direct Hire',
    location: 'US Remote',
    salaryMin: 160000,
    salaryMax: 200000,
    experienceLevel: 'Senior',
    companyName: 'OmniPay Mobile',
    companyLogo: '📱',
    companyTier: 'FinTech Unicorn',
    description: 'Craft consumer-facing mobile payment experiences used by 4 million active users. Focus on swift animation loops, secure biometric auth, and offline transaction queues.',
    responsibilities: [
      'Build modular iOS apps using SwiftUI, Async/Await, and Clean Architecture patterns.',
      'Integrate Secure Enclave hardware authentication and NFC payment protocols.',
      'Maintain 99.9% crash-free rate with thorough unit and UI automation tests.'
    ],
    requirements: [
      '5+ years native iOS development with deep SwiftUI and Combine/Concurrency experience.',
      'Strong knowledge of iOS memory management, performance profiling (Instruments), and App Store delivery.'
    ],
    techStack: ['Swift', 'SwiftUI', 'Combine', 'Xcode', 'CoreData', 'REST/gRPC', 'GraphQL'],
    featured: false,
    urgent: false,
    postedDate: '5 days ago',
    applicantsCount: 22,
    vettingScoreRequired: 87
  },
  {
    id: 'job-6',
    title: 'Full Stack TypeScript & Python Lead',
    category: 'Full Stack',
    engagementType: 'Full-Time Contract',
    location: 'EMEA Remote',
    salaryMin: 145000,
    salaryMax: 185000,
    rateHourly: '$80 - $105 / hr',
    experienceLevel: 'Engineering Lead',
    companyName: 'LogiX Logistics',
    companyLogo: '📦',
    companyTier: 'Series B Startup',
    description: 'Lead a cross-functional squad building real-time supply chain tracking software, automated route optimization engines, and intuitive dispatcher portals.',
    responsibilities: [
      'Develop end-to-end features using React, Node.js, FastAPI, and PostgreSQL.',
      'Optimize geospatial routing queries using PostGIS and Redis geospatial indexes.',
      'Participate in client architecture calls and sprint backlog estimation.'
    ],
    requirements: [
      '6+ years of full stack web engineering experience with modern JS/TS and Python stacks.',
      'Proven leadership skills and experience delivering products in fast-paced startup setups.'
    ],
    techStack: ['TypeScript', 'React', 'Node.js', 'FastAPI', 'Python', 'PostgreSQL', 'Redis'],
    featured: true,
    urgent: false,
    postedDate: 'Just now',
    applicantsCount: 8,
    vettingScoreRequired: 89
  },
  {
    id: 'job-7',
    title: 'Staff Data Engineer (Snowflake & Spark)',
    category: 'Data Engineering',
    engagementType: 'Direct Hire',
    location: 'US Remote',
    salaryMin: 175000,
    salaryMax: 225000,
    experienceLevel: 'Staff / Principal',
    companyName: 'DataPulse Analytics',
    companyLogo: '📊',
    companyTier: 'SaaS Scaleup',
    description: 'Build robust streaming and batch data pipelines feeding real-time BI dashboards, predictive churn models, and customer intelligence platforms.',
    responsibilities: [
      'Construct scalable dbt models, Airflow DAGs, and PySpark stream processing jobs.',
      'Maintain Snowflake data lakehouse schemas, security policies, and cost management optimization.',
      'Collaborate with ML engineers to deploy automated feature stores.'
    ],
    requirements: [
      '6+ years in Data Engineering building enterprise pipelines.',
      'Deep proficiency in SQL, Python, PySpark, Airflow, dbt, and Snowflake/BigQuery.'
    ],
    techStack: ['Python', 'SQL', 'Snowflake', 'dbt', 'Apache Spark', 'Airflow', 'AWS'],
    featured: false,
    urgent: false,
    postedDate: '1 week ago',
    applicantsCount: 16,
    vettingScoreRequired: 91
  },
  {
    id: 'job-8',
    title: 'Principal Cloud Cybersecurity Architect',
    category: 'Cybersecurity',
    engagementType: 'Fractional Lead',
    location: 'US Remote',
    salaryMin: 200000,
    salaryMax: 260000,
    rateHourly: '$130 - $175 / hr',
    experienceLevel: 'Staff / Principal',
    companyName: 'Aegis Shield Cyber',
    companyLogo: '🔐',
    companyTier: 'Enterprise AI',
    description: 'Guide enterprise clients through zero-trust cloud security transformations, automated vulnerability triage, and automated secret governance.',
    responsibilities: [
      'Perform security architecture reviews for cloud-native microservice platforms.',
      'Implement automated SAST/DAST scanning, identity governance, and IAM role least-privilege policies.',
      'Lead incident response strategy and compliance readiness audits.'
    ],
    requirements: [
      '8+ years in cybersecurity, cloud security (AWS/GCP/Azure), and threat modeling.',
      'Industry certifications (CISSP, CCSP, AWS Security Specialty) preferred.'
    ],
    techStack: ['AWS Security', 'Vault', 'WAF', 'Kubernetes Security', 'Python', 'Terraform', 'Datadog Security'],
    featured: false,
    urgent: true,
    postedDate: '2 days ago',
    applicantsCount: 11,
    vettingScoreRequired: 94
  }
];

export const CLIENT_TESTIMONIALS: ClientTestimonial[] = [
  {
    id: 'test-1',
    clientName: 'Marcus Vance',
    role: 'Chief Technology Officer',
    company: 'ApexFinTech Global',
    companyLogo: '🏦',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
    industry: 'FinTech',
    quote: 'NexStaff Tech transformed our hiring pipeline completely. We spent 4 grueling months searching for a Lead React Architect without luck. NexStaff presented three vetted candidates in 36 hours. We hired two, and both passed our rigorous technical evaluation on day one.',
    metrics: {
      timeToHireSaved: '8 Days Avg Hire Time',
      teamScaled: '+14 Senior Engineers',
      costSavings: '35% Saved on Agency Fees'
    },
    featuredVideo: true
  },
  {
    id: 'test-2',
    clientName: 'Elena Rostova',
    role: 'VP of Engineering',
    company: 'NeuralScale Labs',
    companyLogo: '⚡',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300',
    industry: 'AI & Machine Learning',
    quote: 'Finding AI/LLM engineers who actually understand distributed GPU cluster optimization is nearly impossible in today market. NexStaff technical vetting team actually tested candidate CUDA code before sending profiles to us. The accuracy of their talent matching is unmatched.',
    metrics: {
      timeToHireSaved: '6 Days to Placement',
      teamScaled: '+8 AI Infrastructure Staff',
      costSavings: '99% Technical Retention Rate'
    }
  },
  {
    id: 'test-3',
    clientName: 'David Chen',
    role: 'Co-Founder & CEO',
    company: 'BioHealth Cloud',
    companyLogo: '🧬',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
    industry: 'HealthTech',
    quote: 'When scaling our HIPAA-compliant platform, we needed a dedicated DevOps & Full Stack squad that could integrate seamlessly into our agile rituals. NexStaff provided a managed squad of 6 LATAM developers who operate as core team members.',
    metrics: {
      timeToHireSaved: '12 Days Squad Deployment',
      teamScaled: '+6 Managed Engineers',
      costSavings: '$280k Annual Cost Reduction'
    }
  },
  {
    id: 'test-4',
    clientName: 'Sarah Jenkins',
    role: 'Head of People & Engineering',
    company: 'CloudVault Systems',
    companyLogo: '🛡️',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=300',
    industry: 'SaaS & Cloud',
    quote: 'The caliber of developers in NexStaff talent network is exceptional. The vetting report provided for each candidate—including live coding session recordings and system design architecture scores—made our hiring decisions effortless.',
    metrics: {
      timeToHireSaved: '72 Hours First Shortlist',
      teamScaled: '+11 Staff Backend Devs',
      costSavings: '100% On-Time Sprints'
    }
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs-1',
    title: 'Scaling an AI Unicorn GPU Cluster Squad in 14 Days',
    clientName: 'NeuralScale Labs',
    industry: 'AI & LLM Infrastructure',
    challenge: 'NeuralScale needed to double their high-performance computing infrastructure team following a $60M Series B, but traditional tech recruiters sent generic resumes with zero C++/CUDA experience.',
    solution: 'NexStaff deployed our specialized AI Talent Taskforce to source, test, and vet distributed systems engineers across North America and LATAM.',
    results: [
      'Placed 8 Senior AI Infrastructure Engineers within 14 business days.',
      'Achieved a 100% technical interview pass rate with NeuralScale internal panel.',
      'Zero attrition over 12 months with 100% project milestone completion.'
    ],
    teamSizePlaced: 8,
    timeframe: '14 Days',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'cs-2',
    title: 'FinTech Platform Redesign: Embedded React & Go Squad',
    clientName: 'ApexFinTech Global',
    industry: 'Institutional Financial Trading',
    challenge: 'Modernizing a legacy desktop trading terminal into a real-time web interface required deep expertise in Canvas rendering, WebSockets, and low-latency Go microservices.',
    solution: 'NexStaff built a 12-person cross-functional squad with 1 Tech Lead, 6 Senior Frontend Architects, 4 Go Engineers, and 1 QA Automation Lead.',
    results: [
      'Reduced initial platform render time from 1.2s to 42ms.',
      'Shortened product roadmap delivery timeline by 4.5 months.',
      'Saved over $420,000 compared to US-onsite agency recruitment models.'
    ],
    teamSizePlaced: 12,
    timeframe: '3 Weeks',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600'
  }
];

export const CANDIDATE_PROFILES: CandidateProfile[] = [
  {
    id: 'cand-1',
    name: 'Alexander Wright',
    title: 'Senior Staff Full Stack & AI Specialist',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    location: 'Austin, TX (US Remote)',
    experienceYears: 8,
    techStack: ['React', 'Next.js', 'Python', 'PyTorch', 'Node.js', 'PostgreSQL', 'AWS'],
    vettingScore: {
      overall: 96,
      codeQuality: 98,
      systemDesign: 95,
      communication: 96
    },
    availability: 'Immediate (1-2 days)',
    preferredRate: '$115 / hr',
    githubUrl: 'https://github.com',
    linkedinUrl: 'https://linkedin.com',
    summary: 'Ex-Meta senior staff engineer with deep hands-on expertise building distributed web platforms and fine-tuning open-source LLMs.',
    status: 'Interviewing',
    lastActivity: 'Client interview scheduled for Today at 2:00 PM EST'
  },
  {
    id: 'cand-2',
    name: 'Sofia Martinez',
    title: 'Lead Distributed Systems & Go Engineer',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150',
    location: 'Buenos Aires (LATAM Remote)',
    experienceYears: 7,
    techStack: ['Go', 'Rust', 'Kubernetes', 'gRPC', 'Docker', 'PostgreSQL', 'Kafka'],
    vettingScore: {
      overall: 94,
      codeQuality: 96,
      systemDesign: 94,
      communication: 92
    },
    availability: 'Within 2 Weeks',
    preferredRate: '$90 / hr',
    githubUrl: 'https://github.com',
    linkedinUrl: 'https://linkedin.com',
    summary: 'Specializes in high-concurrency event-driven backend architectures, zero-downtime database migrations, and microservice mesh optimization.',
    status: 'Vetted',
    lastActivity: 'Passed NexStaff Level 4 Technical System Design panel'
  },
  {
    id: 'cand-3',
    name: 'Devon Miller',
    title: 'Senior Cloud Security & DevOps Architect',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    location: 'Seattle, WA (US Remote)',
    experienceYears: 9,
    techStack: ['AWS', 'Kubernetes', 'Terraform', 'ArgoCD', 'Python', 'Datadog', 'Vault'],
    vettingScore: {
      overall: 98,
      codeQuality: 97,
      systemDesign: 99,
      communication: 97
    },
    availability: 'Immediate (1-2 days)',
    preferredRate: '$125 / hr',
    githubUrl: 'https://github.com',
    linkedinUrl: 'https://linkedin.com',
    summary: 'AWS Certified Security Specialist. Led multi-region Kubernetes deployments and SOC2/HIPAA compliance automations for high-growth SaaS scaleups.',
    status: 'Offered',
    lastActivity: 'Formal offer extended by BioHealth Cloud ($185k/yr)'
  },
  {
    id: 'cand-4',
    name: 'Priya Sharma',
    title: 'Staff Frontend Architect (React 19 & Canvas)',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
    location: 'Toronto, Canada (Remote)',
    experienceYears: 8,
    techStack: ['React', 'TypeScript', 'Next.js', 'Tailwind', 'WebSockets', 'GraphQL', 'Three.js'],
    vettingScore: {
      overall: 95,
      codeQuality: 96,
      systemDesign: 94,
      communication: 95
    },
    availability: 'Within 2 Weeks',
    preferredRate: '$105 / hr',
    githubUrl: 'https://github.com',
    linkedinUrl: 'https://linkedin.com',
    summary: 'Specialist in low-latency web interfaces, design system component libraries, and interactive visualization dashboards.',
    status: 'Applied',
    lastActivity: 'Code submission submitted & automated test passed'
  }
];

export const APPLIED_TRACKER_ITEMS: AppliedJobTracker[] = [
  {
    jobId: 'job-1',
    jobTitle: 'Senior Staff AI / LLM Infrastructure Engineer',
    companyName: 'NeuralScale Labs',
    appliedDate: 'August 10, 2026',
    status: 'Client Interview',
    nextStep: 'Final 45-min Architectural Deep Dive with VP of Engineering tomorrow at 3:00 PM'
  },
  {
    jobId: 'job-2',
    jobTitle: 'Lead React / Next.js Frontend Architect',
    companyName: 'ApexFinTech Global',
    appliedDate: 'August 6, 2026',
    status: 'Technical Vetting',
    nextStep: 'NexStaff Code Pairing Evaluation Completed (Score: 98/100). Profile submitted to Client.'
  },
  {
    jobId: 'job-6',
    jobTitle: 'Full Stack TypeScript & Python Lead',
    companyName: 'LogiX Logistics',
    appliedDate: 'August 11, 2026',
    status: 'Application Received',
    nextStep: 'Resume and portfolio under initial review by NexStaff Talent Partner.'
  }
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'srv-1',
    iconName: 'Users',
    title: 'Staff Augmentation',
    tagline: 'Individual Vetted Senior Developers On-Demand',
    description: 'Embed world-class senior software engineers directly into your existing engineering organization. They join your Slack, standups, and Jira boards within 48 hours.',
    highlights: [
      'Top 1% pre-vetted engineers (Code, System Design, English fluency)',
      'Zero onboarding drag with plug-and-play developer readiness',
      'Flexible month-to-month contracts with 14-day risk-free trial'
    ],
    idealFor: 'Startups needing fast bandwidth or specialized tech stack expertise.',
    avgDeliveryTime: '24 - 48 Hours'
  },
  {
    id: 'srv-2',
    iconName: 'Cpu',
    title: 'Dedicated Engineering Squads',
    tagline: 'Autonomous Managed Software Delivery Teams',
    description: 'Get an end-to-end engineered squad complete with a Senior Engineering Lead, Senior Developers, UI/UX Designer, and QA Lead built to deliver your product milestones.',
    highlights: [
      'Full squad alignment on agile sprint goals and velocity tracking',
      'Dedicated Tech Lead manages code reviews and architectural oversight',
      'Flexible squad scaling as product requirements evolve'
    ],
    idealFor: 'Companies launching new core products or re-platforming existing systems.',
    avgDeliveryTime: '5 - 10 Days'
  },
  {
    id: 'srv-3',
    iconName: 'Award',
    title: 'Executive & Direct-Hire Search',
    tagline: 'C-Suite, VP of Eng, & Principal Architect Placement',
    description: 'Bespoke executive search for key tech leaders (CTO, VP of Engineering, Chief AI Officer, Principal Staff Architects) with high retention guarantees.',
    highlights: [
      'Exclusive access to passive, top-tier engineering executives',
      '360-degree leadership vetting, cultural assessment, and back-channel references',
      '180-day replacement guarantee on all executive placements'
    ],
    idealFor: 'Scaleups building out long-term executive leadership.',
    avgDeliveryTime: '2 - 3 Weeks'
  },
  {
    id: 'srv-4',
    iconName: 'Globe',
    title: 'Nearshore & Offshore Tech Hubs',
    tagline: 'High-Impact LATAM & EMEA Talent Networks',
    description: 'Tap into vibrant software engineering hubs in LATAM (Mexico, Colombia, Argentina, Brazil) and EMEA with perfect US time-zone overlap and up to 45% cost savings.',
    highlights: [
      'Overlapping workday hours (EST / PST timezone compatibility)',
      'C1/C2 fluent bilingual senior developers',
      'Compliant international payroll, tax, and equipment provisioning managed by NexStaff'
    ],
    idealFor: 'Budget-conscious teams looking for high-quality remote talent.',
    avgDeliveryTime: '3 - 5 Days'
  }
];

export const VETTING_STAGES = [
  {
    step: '01',
    title: 'Algorithm & Code Quality Test',
    description: 'Rigorous 90-minute timed automated coding challenge testing data structures, time complexity, and clean code hygiene.',
    passRate: 'Pass Rate: 12%'
  },
  {
    step: '02',
    title: 'Live System Design & Architecture',
    description: 'Interactive session with a Senior Principal Engineer modeling distributed systems, API security, scalability, and database choices.',
    passRate: 'Pass Rate: 5%'
  },
  {
    step: '03',
    title: 'Live Technical Pairing Session',
    description: 'Real-world bug fixing, code refactoring, and PR code review simulating actual sprint day-to-day workflow.',
    passRate: 'Pass Rate: 3%'
  },
  {
    step: '04',
    title: 'Communication & Culture Vetting',
    description: 'Evaluation of English fluency, proactive problem-solving, stakeholder communication, and remote collaboration standards.',
    passRate: 'Final Verified: Top 1.8%'
  }
];
