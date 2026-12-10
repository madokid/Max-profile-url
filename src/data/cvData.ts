export type ExperienceCategory = 'engineering' | 'finance' | 'community';
export type CertificationCategory = 'tech' | 'finance' | 'leadership';

export interface ExperienceItem {
  id: string; role: string; organization: string; location: string;
  mode: 'In-Person' | 'Hybrid' | 'Remote' | 'Contract' | 'Campus';
  period: string; category: ExperienceCategory;
  kind: 'Work Experience' | 'Volunteer & Early Career';
  highlights: string[]; stack: string[];
}
export interface ProjectItem {
  id: string; title: string; organization: string; year: string; discipline: string;
  summary: string; image?: string; imageAlt?: string;
  variant: 'featured' | 'standard' | 'architectural'; accentTag: string;
  tools: string[]; outcomes: string[];
}
export interface SkillGroup { id: string; title: string; subtitle: string; items: string[]; }
export interface EducationItem { id: string; degree: string; institution: string; period: string; location: string; }
export interface CertificationItem { id: string; title: string; issuer: string; year: string; category: CertificationCategory; }

export const PROFILE = {
  fullName: 'Adoki, Maxwell Dagogo', shortName: 'Maxwell Adoki',
  headline: 'Junior AI Engineer · Python & Go Developer',
  subheadline: 'Building practical software solutions through structured problem-solving, collaborative engineering and applied AI workflows.',
  roleSummary: 'Junior AI Engineer · Python & Go Developer · Software Applications',
  phone: '+2347031510577', phoneDisplay: '+234 703 151 0577',
  email: 'maxwelladoki@yahoo.com', location: 'Port Harcourt, Rivers State, Nigeria',
  portraitImage: '/assets/aistudio/20260619_231421_8ae7f5f5.jpg',
  portraitImageAlt: 'Portrait photograph of Adoki, Maxwell Dagogo',
  heroImage: '/src/assets/images/maxwell_coding_refined_1796773346304.jpg',
  heroImageAlt: 'Adoki, Maxwell Dagogo working at his laptop in a daylight workspace',
  advisoryImage: '/src/assets/images/maxwell_advisory_refined_1796773346338.jpg',
  advisoryImageAlt: 'Adoki, Maxwell Dagogo seated at his desk with laptop during advisory work',
};

export const CAREER_METRICS = [
  { value: '2018–2026', label: 'Technology & Project Experience', detail: 'Andela · Learn2Earn · Talent Nation' },
  { value: '2021–Now', label: 'Insurance & Digital Operations', detail: 'Leadway Assurance Ltd.' },
  { value: '3', label: 'Featured Collaborative Projects', detail: 'API Key Generator · Go Piscine · COVID-19 Estimator' },
  { value: 'B.Sc.', label: 'Scientific Academic Foundation', detail: 'University of Port Harcourt' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'api-key-generator', title: 'API Key Generator', organization: 'Talent Nation, Nigeria', year: 'July 2026',
    discipline: 'Application Engineering · API Workflows',
    summary: 'Collaborative team project to develop an API key generator as part of practical AI Engineering training.',
    image: '/src/assets/images/project_api_keygen_1796771625281.jpg',
    imageAlt: 'Technical illustration representing an API key generation workflow',
    variant: 'featured', accentTag: 'Collaborative Engineering',
    tools: ['Python', 'JavaScript', 'React Native', 'HTML', 'CSS', 'API Concepts'],
    outcomes: [
      'Translated project instructions into development tasks and coordinated work within a shared engineering team.',
      'Participated in application workflow planning and frontend/backend development discussions.',
      'Applied iterative technical investigation, AI-assisted learning and collaborative problem-solving during project work.',
    ],
  },
  {
    id: 'golang-piscine', title: 'Go Programming Piscine & Hackathon Quads', organization: 'Learn2Earn Trials, Nigeria', year: 'March 2026',
    discipline: 'Go Programming · Algorithmic Problem-Solving',
    summary: 'Project-based Go programming practice and collaborative hackathon work using terminal-first development and version control.',
    image: '/src/assets/images/project_golang_piscine_1796771626195.jpg',
    imageAlt: 'Go programming workspace and development schematics',
    variant: 'standard', accentTag: 'Go Development',
    tools: ['Golang', 'Gitea', 'VS Code', 'Terminal', 'Debugging'],
    outcomes: [
      'Decomposed multi-stage programming challenges into logical steps before implementation.',
      'Executed and debugged Go programs, reviewed unexpected behaviour and refined solutions.',
      'Collaborated in four-person engineering quads using Gitea-based version-control workflows.',
    ],
  },
  {
    id: 'covid-estimator', title: 'COVID-19 Estimator & #BuildforSDG Graphics', organization: 'Facebook / Andela · Developer Circles', year: '2018–2020',
    discipline: 'Collaborative Technology Project · Visual Communication',
    summary: 'Contributed graphics and visual communication to a collaborative COVID-19 Estimator initiative under the Facebook/Andela #BuildforSDG Challenge.',
    image: '/src/assets/images/project_covid_estimator_1796771626235.jpg',
    imageAlt: 'COVID-19 estimator project visual',
    variant: 'standard', accentTag: 'BuildforSDG',
    tools: ['GitHub', 'Slack', 'Google Docs', 'CorelDRAW', 'Terminal'],
    outcomes: [
      'Supported project communication by preparing graphics and visual assets for a collaborative technology initiative.',
      'Coordinated project-related work through distributed collaboration tools.',
      'Contributed visual communication for Facebook Developer Circles activities.',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'talent-nation', role: 'AI Engineering Intern', organization: 'Talent Nation', location: 'Nigeria',
    mode: 'In-Person', period: 'July 2026', category: 'engineering', kind: 'Work Experience',
    highlights: [
      'Interpreted project briefs and progression-based practical tasks, breaking development objectives into manageable engineering activities.',
      'Investigated programming concepts, application requirements and technical issues using documentation and AI-assisted learning workflows.',
      'Collaborated on a team-built API Key Generator, participating in workflow planning, API-related discussions and frontend/backend coordination.',
      'Applied Python, JavaScript, React Native, HTML and CSS during practical development exercises and project assessments.',
      'Participated in iterative problem-solving, debugging discussions, peer review and task validation within a collaborative engineering cohort.',
    ],
    stack: ['Python', 'JavaScript', 'React Native', 'HTML/CSS', 'API Concepts', 'VS Code', 'ChatGPT', 'Gemini', 'Claude'],
  },
  {
    id: 'leadway-assurance', role: 'Hybrid Insurance Advisor & Client Acquisition Officer', organization: 'Leadway Assurance Ltd.',
    location: 'Rivers State, Nigeria', mode: 'Hybrid', period: '2021–Present', category: 'finance', kind: 'Work Experience',
    highlights: [
      'Analysed client insurance and pension requirements, translated business needs into product information and supported wealth-protection consultations.',
      'Supported digital business workflows through the Leadway Sales Application, CRM tools and Policy Administration System (PAS), including product presentation and customer onboarding assistance.',
      'Applied ChatGPT and Gemini AI to research, structure, draft and refine insurance-related information and promotional communication.',
      'Developed and refined promotional flyer content by combining AI-assisted copy development with graphic-design tools and visual layout workflows.',
      'Structured complex customer information into Microsoft Excel spreadsheets and Word documents through categorisation, formatting and document organisation for clearer review and retrieval.',
      'Used a WhatsApp AI Agent alongside ChatGPT and Gemini AI to support routine information processing and customer communication tasks.',
      'Reviewed AI-assisted outputs for clarity, relevance and professional suitability before using them in business workflows.',
    ],
    stack: ['ChatGPT', 'Gemini AI', 'WhatsApp AI Agent', 'Microsoft Excel', 'Microsoft Word', 'CRM', 'PAS', 'Leadway Sales App', 'Zoom', 'Google Teams'],
  },
  {
    id: 'learn2earn', role: 'Go Programming Project Student', organization: 'Learn2Earn Trials', location: 'Nigeria',
    mode: 'In-Person', period: 'March 2026', category: 'engineering', kind: 'Volunteer & Early Career',
    highlights: [
      'Analysed programming problem statements and decomposed them into logical implementation steps.',
      'Implemented solutions to intensive Go programming exercises using VS Code and terminal-based workflows.',
      'Executed programs, investigated errors, debugged code and refined solutions against expected behaviour.',
      'Collaborated in four-person engineering quads, sharing technical findings and coordinating development tasks through Gitea version control.',
      'Participated in coding and hackathon challenges focused on structured implementation, iterative problem-solving and peer debugging.',
    ],
    stack: ['Golang', 'Gitea', 'VS Code', 'Terminal', 'Debugging', 'Collaborative Development'],
  },
  {
    id: 'google-andela', role: 'Graphics Artist / Project Intern', organization: 'Google by Andela', location: 'Remote',
    mode: 'Remote', period: '2018–2020', category: 'engineering', kind: 'Work Experience',
    highlights: [
      'Collaborated on a COVID-19 Estimator initiative for the Facebook/Andela #BuildforSDG Challenge, contributing graphics and visual communication rather than claiming ownership of its predictive model.',
      'Prepared visual communication assets supporting Facebook Developer Circles activities.',
      'Worked within distributed project workflows using GitHub, Slack, Google Docs, Terminal and CorelDRAW.',
    ],
    stack: ['GitHub', 'Slack', 'Google Docs', 'Terminal', 'CorelDRAW'],
  },  {
    id: 'bereton-computer-club',
    role: 'Member, Computer Club',
    organization: 'Bereton College',
    location: 'Port Harcourt, Rivers State',
    mode: 'Campus',
    period: '2000–2004',
    category: 'community',
    kind: 'Volunteer & Early Career',
    highlights: [
      'Practised Microsoft Disk Operating System (MS-DOS) command-line fundamentals.',
      'Applied Microsoft PowerPoint and Corel graphics skills to design personal technical projects.',
      'Engaged in analytical desktop games to develop problem-solving and mental agility.',
    ],
    stack: ['MS-DOS', 'Microsoft PowerPoint', 'Corel graphics', 'Analytical desktop games'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'software-dev', title: '01. Software & Application Development',
    subtitle: 'Programming languages, web fundamentals and collaborative development tools.',
    items: ['Python', 'Golang (Go)', 'JavaScript', 'React Native', 'HTML & CSS', 'API Concepts', 'Data Structures', 'VS Code', 'Terminal', 'GitHub & Gitea', 'Debugging', 'Software Testing'],
  },
  {
    id: 'engineering-workflow', title: '02. Engineering Workflows',
    subtitle: 'Practical processes used across training and collaborative project work.',
    items: ['Requirements Interpretation', 'Task Decomposition', 'Workflow Planning', 'Iterative Implementation', 'Debugging & Error Investigation', 'Testing & Validation', 'Version Control', 'Peer Collaboration'],
  },
  {
    id: 'ai-productivity', title: '03. Applied AI & Business Productivity',
    subtitle: 'AI tools applied to information, communication and business documentation.',
    items: ['ChatGPT', 'Gemini AI', 'WhatsApp AI Agent', 'AI-Assisted Research & Drafting', 'Content Structuring', 'Promotional Flyer Development', 'Customer-Data Organisation', 'Microsoft Excel & Word'],
  },
  {
    id: 'business-design', title: '04. Business Systems & Visual Communication',
    subtitle: 'Insurance operations, customer-facing systems and digital design.',
    items: ['CRM Workflows', 'Policy Administration System (PAS)', 'Leadway Sales App', 'Insurance & Pension Consultancy', 'CorelDRAW', 'Canva', 'Adobe Tools', 'Zoom & Google Teams'],
  },
];

export const EDUCATION: EducationItem[] = [
  { id: 'uniport', degree: 'Bachelor of Science (B.Sc.) in Microbiology', institution: 'University of Port Harcourt', period: '2006–2010', location: 'Port Harcourt, Nigeria' },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { id: 'niit', title: 'Multimedia Certificate', issuer: 'National Institute of Information Technology (NIIT)', year: '2025', category: 'tech' },
  { id: 'ciin', title: 'Chartered Insurance Institute of Nigeria (CIIN)', issuer: 'Chartered Insurance Institute of Nigeria', year: '2022', category: 'finance' },
  { id: 'buildforsdg', title: 'Certificate of Participation — #BuildforSDG Challenge', issuer: 'Facebook / Andela', year: '2020', category: 'tech' },
  { id: 'cyberdiplomacy', title: 'CyberDiplomacy Certificate of Completion', issuer: 'United Nations', year: '2020', category: 'tech' },
  { id: 'covid-mbru', title: 'COVID-19 Certificate', issuer: 'Mohammed Bin Rashid University of Medicine', year: '2020', category: 'leadership' },
];
