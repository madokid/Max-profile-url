export type ExperienceCategory = 'engineering' | 'finance' | 'community';
export type CertificationCategory = 'tech' | 'finance' | 'leadership';

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  mode: 'In-Person' | 'Hybrid' | 'Remote' | 'Contract' | 'Campus';
  period: string;
  category: ExperienceCategory;
  kind: 'Work Experience' | 'Volunteer & Early Career';
  highlights: string[];
  stack: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  organization: string;
  year: string;
  discipline: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  variant: 'featured' | 'standard' | 'architectural';
  accentTag: string;
  tools: string[];
  outcomes: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: CertificationCategory;
}

export const PROFILE = {
  fullName: 'Adoki, Maxwell Dagogo',
  shortName: 'Maxwell Adoki',
  headline: 'Engineering AI systems, Go software, and trusted wealth protection.',
  subheadline:
    'To work in a challenging organization where career development is encouraged and professionalism enhanced.',
  roleSummary: 'AI Engineering Intern · Go & Python Developer · Hybrid Insurance Advisor',
  phone: '+2347031510577',
  phoneDisplay: '+234 703 151 0577',
  email: 'maxwelladoki@yahoo.com',
  location: 'Port Harcourt, Rivers State, Nigeria',
  portraitImage: '/assets/aistudio/20260619_231421_8ae7f5f5.jpg',
  portraitImageAlt: 'Portrait photograph of Adoki, Maxwell Dagogo',
  heroImage: '/src/assets/images/maxwell_coding_refined_1796773346304.jpg',
  heroImageAlt: 'Adoki, Maxwell Dagogo working intently at his laptop in a daylight workspace',
  advisoryImage: '/src/assets/images/maxwell_advisory_refined_1796773346338.jpg',
  advisoryImageAlt: 'Adoki, Maxwell Dagogo seated at his desk with laptop and mouse during corporate advisory work',
  referencesNote: 'References available upon request.',
};

export const CAREER_METRICS = [
  {
    value: '2018–2026',
    label: 'Software, AI & Design Progression',
    detail: 'Andela · Learn2Earn · Talent Nation',
  },
  {
    value: '5+ Years',
    label: 'Corporate Insurance & SaaS Advisory',
    detail: 'Leadway Assurance Ltd., Rivers State',
  },
  {
    value: '11',
    label: 'Professional Certifications & Honors',
    detail: 'NIIT · CIIN · UN · CAPM · HSE III',
  },
  {
    value: 'B.Sc.',
    label: 'Microbiology Foundation',
    detail: 'University of Port Harcourt (2010)',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'api-key-generator',
    title: 'API Key Generator & AI Build Pipeline',
    organization: 'Talent Nation, Nigeria',
    year: 'July 2026',
    discipline: 'AI Engineering · Backend & Frontend',
    summary:
      'Collaborated in an in-person engineering cohort to design and build an Application Programming Interface (API) key generator while completing project-based full-stack assessments.',
    image: '/src/assets/images/project_api_keygen_1796771625281.jpg',
    imageAlt: 'Technical isometric rendering of a cryptographic API key generation pipeline',
    variant: 'featured',
    accentTag: 'Featured Engineering',
    tools: ['Python', 'JavaScript', 'React Native', 'HTML & CSS', 'APIs', 'Gemini / Claude / ChatGPT'],
    outcomes: [
      'Built an API key generator within a collaborative problem-sharing engineering team.',
      'Applied Python, JavaScript, React Native, HTML/CSS, and structured data packages to daily technical tasks.',
      'Combined structured prompting across Gemini, ChatGPT, and Claude to accelerate backend and frontend delivery.',
    ],
  },
  {
    id: 'golang-piscine',
    title: 'Go Language Piscine & Hackathon Quads',
    organization: 'Learn2Earn Trials, Nigeria',
    year: 'March 2026',
    discipline: 'Systems Programming · Collaborative Quads',
    summary:
      'Solved intensive piscine engineering challenges and shipped team software projects in Go (Golang) inside competitive hackathon sprints.',
    image: '/src/assets/images/project_golang_piscine_1796771626195.jpg',
    imageAlt: 'Go concurrency architecture schematics and minimalist mechanical keyboard on concrete desk',
    variant: 'standard',
    accentTag: 'Golang Systems',
    tools: ['Golang (Go)', 'Gitea', 'VS Code', 'Terminal IDE', 'Debugging & Testing'],
    outcomes: [
      'Engineered solutions for multi-stage piscine programming assignments under strict sprint deadlines.',
      'Collaborated in four-person engineering quads using Gitea version control and terminal-first workflows.',
      'Competed in coding hackathon challenges emphasizing clean modular logic and peer debugging.',
    ],
  },
  {
    id: 'covid-estimator',
    title: 'COVID-19 Epidemiological Estimator & SDG Graphics',
    organization: 'Google by Andela · Facebook Developer Circles',
    year: '2018 – 2020',
    discipline: 'Web Modeling · Developer Community Design',
    summary:
      'Collaborated remotely in an engineering squad to build a COVID-19 impact estimator for the #BuildforSDG Challenge alongside backend graphics work for Facebook Developer Circles.',
    image: '/src/assets/images/project_covid_estimator_1796771626235.jpg',
    imageAlt: 'Epidemiological estimator and predictive analytics interface on dark matte display',
    variant: 'standard',
    accentTag: 'BuildforSDG',
    tools: ['GitHub', 'Slack', 'CorelDraw', 'Terminal', 'Google Docs', 'MS-DOS'],
    outcomes: [
      'Delivered team-built COVID-19 estimator workflows under the Facebook/Andela #BuildforSDG Challenge.',
      'Produced backend graphics and visual communication assets for Facebook Developer Circles.',
      'Coordinated distributed software delivery across Slack, GitHub, and Google Docs.',
    ],
  },
  {
    id: 'leadway-pas-crm',
    title: 'Enterprise Insurance Advisory, PAS & Sales App Enablement',
    organization: 'Leadway Assurance Ltd., Rivers State',
    year: '2021 – Present',
    discipline: 'Fintech SaaS · Wealth Protection',
    summary:
      'Bridging corporate client acquisition with Policy Administration Systems (PAS), CRM workflows, and technical enablement on the Leadway Sales Application.',
    variant: 'architectural',
    accentTag: 'Corporate SaaS',
    tools: ['Leadway Sales App', 'PAS', 'CRM Systems', 'UCaaS (Zoom, Google Teams)', 'Wealth Planning'],
    outcomes: [
      'Led corporate sales of insurance policies and structured pension plans for key accounts.',
      'Provided hands-on technical assistance for staff and clients adopting the Leadway Sales Application.',
      'Orchestrated remote and hybrid engagements across CRM, PAS, Zoom, and Google Teams.',
    ],
  },
  {
    id: 'binance-creator',
    title: 'Cryptocurrency Broadcast Analysis & User Onboarding',
    organization: 'Binance Cryptocurrency Application',
    year: '2021 – 2026',
    discipline: 'Digital Markets · Community Education',
    summary:
      'Active trader, creator, and analyst contributing live broadcast commentary and guiding users on compliant navigation within the Binance ecosystem.',
    variant: 'architectural',
    accentTag: 'Digital Assets',
    tools: ['Binance App', 'Live Broadcasts', 'Market Analysis', 'Community Guides'],
    outcomes: [
      'Participated as listener and financial analyst in live broadcasts while strictly observing platform rules.',
      'Guided readers and listeners through Binance workflows to optimize account utility safely.',
      'Maintained active participation across community reward campaigns and analytical sessions.',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'talent-nation',
    role: 'AI Engineering Intern',
    organization: 'Talent Nation',
    location: 'Nigeria',
    mode: 'In-Person',
    period: 'July 2026',
    category: 'engineering',
    kind: 'Work Experience',
    highlights: [
      'Studied Artificial Intelligence with progression-based practical assessments across backend and frontend build tools.',
      'Practiced structured problem-sharing and interpersonal collaboration to resolve daily engineering challenges.',
      'Joined a team to build an Application Programming Interface (API) key generator.',
      'Applied targeted AI prompting across Gemini, ChatGPT, and Claude for accelerated technical learning.',
      'Utilized Python, HTML, CSS, React Native, JavaScript, APIs, data structures, and software packages.',
    ],
    stack: ['Python', 'JavaScript', 'React Native', 'HTML/CSS', 'APIs', 'Gemini · ChatGPT · Claude'],
  },
  {
    id: 'leadway-assurance',
    role: 'Insurance Advisor & Client Acquisition Officer',
    organization: 'Leadway Assurance Ltd.',
    location: 'Rivers State, Nigeria',
    mode: 'Hybrid',
    period: '2021 – Present',
    category: 'finance',
    kind: 'Work Experience',
    highlights: [
      'Drove corporate sales of insurance policies and structured pension plans across key client accounts.',
      'Provided technical assistance to colleagues and clients using the Leadway Sales Application and supported CRM-based product presentations.',
      'Used ChatGPT and Gemini AI to assist with drafting and refining promotional copy and flyer content for insurance-product communication.',
      'Used AI-assisted workflows, including ChatGPT, Gemini AI and a WhatsApp AI Agent, to support routine information processing and customer communication.',
      'Organised complex customer information into structured Microsoft Excel spreadsheets and Word documents, improving readability and document retrieval.',
      'Worked with Policy Administration System (PAS), SaaS tools, Zoom and Google Teams while providing wealth-protection and pension/insurance consultancy.',
    ],
    stack: ['ChatGPT', 'Gemini AI', 'WhatsApp AI Agent', 'Microsoft Excel', 'Microsoft Word', 'PAS', 'CRM', 'Leadway Sales App', 'Zoom & Google Teams'],
  },
  {
    id: 'learn2earn',
    role: 'Project Student',
    organization: 'Learn2Earn Trials',
    location: 'Nigeria',
    mode: 'In-Person',
    period: 'March 2026',
    category: 'engineering',
    kind: 'Volunteer & Early Career',
    highlights: [
      'Proffered tested solutions for intensive piscine class engineering projects.',
      'Collaborated in teams and quads to architect and build software projects in Go (Golang).',
      'Participated in competitive coding hackathon challenges.',
      'Operated Gitea, VS Code, and Terminal IDEs for version-controlled collaborative development.',
    ],
    stack: ['Golang', 'Gitea', 'VS Code', 'Terminal IDE', 'Hackathons'],
  },
  {
    id: 'binance',
    role: 'Trader & Creator',
    organization: 'Binance Cryptocurrency Application',
    location: 'Remote / Digital',
    mode: 'Remote',
    period: '2021 – 2026',
    category: 'finance',
    kind: 'Volunteer & Early Career',
    highlights: [
      'Participated as both listener and financial analyst in live broadcasts while adhering to Binance rules and regulations.',
      'Assisted community listeners and readers on navigating the Binance application effectively.',
      'Contributed consistently in structured community reward events.',
    ],
    stack: ['Binance Platform', 'Financial Analysis', 'Live Broadcasts', 'Community Guidance'],
  },
  {
    id: 'google-andela',
    role: 'Graphics Artist & Project Intern',
    organization: 'Google by Andela',
    location: 'Remote',
    mode: 'Remote',
    period: '2018 – 2020',
    category: 'engineering',
    kind: 'Work Experience',
    highlights: [
      'Created backend graphics designs supporting Facebook Developer Circles initiatives.',
      'Collaborated within a distributed engineering team to build a COVID-19 estimator.',
      'Utilized Slack, GitHub, MS-DOS, Terminal, and CorelDraw as core collaborative SaaS and design tools.',
      'Delivered client and community jobs through social media workflows and Google Docs.',
    ],
    stack: ['GitHub', 'Slack', 'CorelDraw', 'Terminal', 'Google Docs'],
  },
  {
    id: 'access-bank',
    role: 'Account Opening Agent',
    organization: 'Owajima Amah (Access Bank Plc.)',
    location: 'Nigeria',
    mode: 'Contract',
    period: '2011',
    category: 'finance',
    kind: 'Volunteer & Early Career',
    highlights: [
      'Received and managed official banking materials required for new customer account onboarding.',
      'Collated customer documentation and redirected verified records accurately to the database manager.',
    ],
    stack: ['Banking Operations', 'Data Collation', 'Database Handoff'],
  },
  {
    id: 'bereton-club',
    role: 'Member, Computer Club',
    organization: 'Bereton College',
    location: 'Port Harcourt, Rivers State',
    mode: 'Campus',
    period: '2011',
    category: 'community',
    kind: 'Volunteer & Early Career',
    highlights: [
      'Practiced Microsoft Disk Operating System (MS-DOS) command-line fundamentals.',
      'Applied PowerPoint and Corel graphics skills to design personal technical projects.',
      'Engaged in analytical desktop games for problem-solving and mental agility.',
    ],
    stack: ['MS-DOS', 'PowerPoint', 'Corel Graphics'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'software-dev',
    title: '01. Software & Web Engineering',
    subtitle: 'Languages, databases, version control, and deployment workflows.',
    items: [
      'Python',
      'Golang (Go)',
      'JavaScript & React Native',
      'HTML & CSS',
      'SQL Databases',
      'APIs & Data Structures',
      'VS Code & Terminal IDEs',
      'GitHub & Gitea',
      'Web Hosting & Deployment',
      'Debugging & Software Testing',
    ],
  },
  {
    id: 'ai-prompting',
    title: '02. AI Prompting & Rapid Learning',
    subtitle: 'Modern AI-assisted development and visual comprehension.',
    items: [
      'Artificial Intelligence Prompting',
      'ChatGPT, Gemini AI & WhatsApp AI Agent',
      'AI-Assisted Content and Flyer Development',
      'AI-Assisted Customer Information Organisation',
      'Visual Study & Quick Learning',
      'Problem-Sharing Collaboration',
      'Working Under Pressure',
    ],
  },
  {
    id: 'design-office',
    title: '03. Visual Design & Productivity',
    subtitle: 'Graphics tooling, editorial layouts, and team communication.',
    items: [
      'Adobe Creative Suite',
      'Canva Graphics',
      'CorelDraw',
      'Microsoft Office & PowerPoint',
      'Slack & Google Docs',
      'Resume & Document Structuring',
    ],
  },
  {
    id: 'domain-leadership',
    title: '04. Advisory, HSE & Leadership',
    subtitle: 'Corporate insurance, safety standards, and client operations.',
    items: [
      'Insurance & Pension Consultancy',
      'Wealth Protection Planning',
      'Policy Administration System (PAS)',
      'CRM & Leadway Sales App',
      'SaaS & UCaaS (Zoom, Google Teams)',
      'Health, Safety & Environment (HSE)',
      'Marketing & Team Leadership',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'uniport',
    degree: 'Bachelor of Science (B.Sc.) in Microbiology',
    institution: 'University of Port Harcourt',
    period: '2006 – 2010',
    location: 'Port Harcourt, Nigeria',
  },
  {
    id: 'bereton-college',
    degree: 'West African Examination Council / NECO',
    institution: 'Bereton College',
    period: '1998 – 2004',
    location: 'Port Harcourt, Nigeria',
  },
  {
    id: 'bereton-primary',
    degree: 'First School Leaving Certificate',
    institution: 'Bereton Montessori Nursery and Primary School',
    period: '1990 – 1997',
    location: 'Port Harcourt, Nigeria',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'niit',
    title: 'Multimedia Certificate',
    issuer: 'National Institute of Information Technology (NIIT)',
    year: '2025',
    category: 'tech',
  },
  {
    id: 'ciin',
    title: 'Chartered Insurance Institute of Nigeria (CIIN)',
    issuer: 'Chartered Insurance Institute of Nigeria',
    year: '2022',
    category: 'finance',
  },
  {
    id: 'buildforsdg',
    title: 'Certificate of Participation — #BuildforSDG Challenge',
    issuer: 'Facebook / Andela',
    year: '2020',
    category: 'tech',
  },
  {
    id: 'cyberdiplomacy',
    title: 'CyberDiplomacy Certificate of Completion',
    issuer: 'United Nations',
    year: '2020',
    category: 'tech',
  },
  {
    id: 'covid-mbru',
    title: 'COVID-19 Certificate',
    issuer: 'Mohammed Bin Rashid University of Medicine',
    year: '2020',
    category: 'leadership',
  },
  {
    id: 'am-abs',
    title: 'Associate Member (Am.ABS)',
    issuer: 'African Business School',
    year: '2016',
    category: 'finance',
  },
  {
    id: 'hse-iii',
    title: 'Health, Safety and Environment Certificate (HSE III)',
    issuer: 'HSE Certification Body',
    year: '2016',
    category: 'leadership',
  },
  {
    id: 'capm',
    title: 'Certified Associate in Project Management (CAPM)',
    issuer: 'Project Management Institute',
    year: '2016',
    category: 'leadership',
  },
  {
    id: 'nysc',
    title: 'National Youth Service Corps Certificate (NYSC)',
    issuer: 'Federal Republic of Nigeria',
    year: '2014',
    category: 'leadership',
  },
  {
    id: 'niger-merit',
    title: 'Award of Merit',
    issuer: 'Niger State Governorship Board',
    year: '2014',
    category: 'leadership',
  },
  {
    id: 'civitas',
    title: 'Certificate of Achievement — Project Citizen',
    issuer: 'CIVITAS, U.S. Department of State',
    year: '2000',
    category: 'leadership',
  },
];
