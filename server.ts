import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';
import JSZip from 'jszip';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BASE_DIR = path.resolve(__dirname);
const PORT = Number(process.env.PORT) || 3000;

const ROOT_ALLOWLIST = [
  'index.html',
  'package.json',
  'server.ts',
  'tsconfig.json',
  'vite.config.ts',
  'metadata.json',
  '.env.example',
  '.gitignore',
];

function isConfinedPath(targetPath: string): boolean {
  const resolved = path.resolve(targetPath);
  return resolved.startsWith(BASE_DIR + path.sep);
}

function collectPortfolioFiles(): { relativePath: string; absolutePath: string; size: number }[] {
  const collected: { relativePath: string; absolutePath: string; size: number }[] = [];

  for (const filename of ROOT_ALLOWLIST) {
    const candidate = path.resolve(BASE_DIR, filename);
    if (!isConfinedPath(candidate) || !fs.existsSync(candidate)) continue;
    const stat = fs.lstatSync(candidate);
    if (stat.isSymbolicLink() || !stat.isFile()) continue;
    collected.push({ relativePath: filename, absolutePath: candidate, size: stat.size });
  }

  for (const dirName of ['src', 'public']) {
    const targetDir = path.resolve(BASE_DIR, dirName);
    if (isConfinedPath(targetDir) && fs.existsSync(targetDir)) {
      const walk = (dir: string) => {
        const entries = fs.readdirSync(dir, { withFileTypes: true });
        for (const entry of entries) {
          if (entry.name.startsWith('.')) continue;
          const fullPath = path.resolve(dir, entry.name);
          if (!isConfinedPath(fullPath)) continue;
          const stat = fs.lstatSync(fullPath);
          if (stat.isSymbolicLink()) continue;
          if (stat.isDirectory()) {
            walk(fullPath);
          } else if (stat.isFile()) {
            const rel = path.relative(BASE_DIR, fullPath).split(path.sep).join('/');
            collected.push({ relativePath: rel, absolutePath: fullPath, size: stat.size });
          }
        }
      };
      walk(targetDir);
    }
  }

  return collected;
}

const CV_TEXT_CONTENT = `ADOKI MAXWELL DAGOGO
JUNIOR AI ENGINEER | PYTHON & GO DEVELOPER | SOFTWARE APPLICATIONS
Port Harcourt, Rivers State, Nigeria | +234 703 151 0577 | maxwelladoki@yahoo.com

PROFESSIONAL PROFILE
Junior AI Engineering and Software Development professional with practical project exposure across Python, Go, API-oriented application development, frontend/backend workflows, debugging, software testing and collaborative engineering. Experienced in applying AI-assisted workflows to business operations, including insurance information processing, customer-data organisation, digital content development and client support. Participated in project-based engineering training and collaborative application development, with exposure to requirements interpretation, task decomposition, implementation workflows, iterative debugging, validation and version control. Combines software-development experience with corporate business operations and a B.Sc. scientific background.

TECHNICAL COMPETENCIES
Programming: Python, Go, JavaScript.
Web & application: React Native, HTML, CSS, API concepts, data structures.
Engineering workflows: Requirements interpretation, task decomposition, workflow planning, iterative implementation, debugging, testing, validation, version control and peer collaboration.
Developer tools: VS Code, terminal, GitHub, Gitea.
Applied AI tools: ChatGPT, Gemini AI, WhatsApp AI Agent, Claude-assisted technical learning.
Business data & systems: Microsoft Excel, Microsoft Word, CRM, Policy Administration System (PAS), Leadway Sales App.
Visual communication: CorelDRAW, Canva, Adobe tools, promotional flyer development.

PROFESSIONAL EXPERIENCE

TALENT NATION, NIGERIA | In-Person AI Engineering Intern | July 2026
- Interpreted project briefs and progression-based practical tasks, breaking development objectives into manageable engineering activities.
- Investigated programming concepts, application requirements and technical issues using documentation and AI-assisted learning workflows.
- Collaborated on a team-built API Key Generator, participating in workflow planning, API-related discussions and frontend/backend coordination.
- Applied Python, JavaScript, React Native, HTML and CSS during practical development exercises and project assessments.
- Participated in iterative problem-solving, debugging discussions, peer review and task validation within a collaborative engineering cohort.
Tools: Python, JavaScript, React Native, HTML/CSS, API concepts, VS Code, ChatGPT, Gemini, Claude.

LEADWAY ASSURANCE LTD. | Hybrid Insurance Advisor & Client Acquisition Officer | Rivers State, Nigeria | 2021–Present
- Analysed client insurance and pension requirements, translated business needs into product information and supported wealth-protection consultations.
- Supported digital business workflows through the Leadway Sales Application, CRM tools and Policy Administration System (PAS), including product presentation and customer onboarding assistance.
- Applied ChatGPT and Gemini AI to research, structure, draft and refine insurance-related information and promotional communication.
- Developed and refined promotional flyer content by combining AI-assisted copy development with graphic-design tools and visual layout workflows.
- Structured complex customer information into Microsoft Excel spreadsheets and Word documents through categorisation, formatting and document organisation for clearer review and retrieval.
- Used a WhatsApp AI Agent alongside ChatGPT and Gemini AI to support routine information processing and customer communication tasks.
- Reviewed AI-assisted outputs for clarity, relevance and professional suitability before using them in business workflows.
Tools: ChatGPT, Gemini AI, WhatsApp AI Agent, Excel, Word, CRM, PAS, Leadway Sales App, Zoom, Google Teams.

LEARN2EARN TRIALS, NIGERIA | Go Programming Project Student | March 2026
- Analysed programming problem statements and decomposed them into logical implementation steps.
- Implemented solutions to intensive Go programming exercises using VS Code and terminal-based workflows.
- Executed programs, investigated errors, debugged code and refined solutions against expected behaviour.
- Collaborated in four-person engineering quads, sharing technical findings and coordinating development tasks through Gitea version control.
- Participated in coding and hackathon challenges focused on structured implementation, iterative problem-solving and peer debugging.
Tools: Go, Gitea, VS Code, terminal, debugging and collaborative development.

GOOGLE BY ANDELA | Remote Graphics Artist / Project Intern | 2018–2020
- Collaborated on a COVID-19 Estimator initiative for the Facebook/Andela #BuildforSDG Challenge, contributing graphics and visual communication rather than claiming ownership of its predictive model.
- Prepared visual communication assets supporting Facebook Developer Circles activities.
- Worked within distributed project workflows using GitHub, Slack, Google Docs, Terminal and CorelDRAW.

SELECTED PROJECT EXPERIENCE
API KEY GENERATOR — TALENT NATION (2026)
Collaborative application project. Participated in project task interpretation, workflow planning, API-related discussions, frontend/backend coordination and iterative team problem-solving.

GO PROGRAMMING PISCINE & HACKATHON QUADS — LEARN2EARN TRIALS (2026)
Project-based Go programming practice involving problem decomposition, implementation, execution, debugging, solution refinement and Gitea-based team collaboration.

COVID-19 ESTIMATOR & #BUILDFORSDG GRAPHICS — FACEBOOK/ANDELA (2018–2020)
Collaborative technology initiative. Contributed visual communication and graphics; no individual ownership of predictive modelling is claimed.

EDUCATION
B.Sc. Microbiology — University of Port Harcourt, Nigeria | 2006–2010

SELECTED CERTIFICATIONS
Multimedia Certificate — NIIT (2025)
Chartered Insurance Institute of Nigeria (CIIN) (2022)
Certificate of Participation — Facebook/Andela #BuildforSDG Challenge (2020)
CyberDiplomacy Certificate of Completion — United Nations (2020)
COVID-19 Certificate — Mohammed Bin Rashid University of Medicine (2020)

CURRENT TECHNICAL DEVELOPMENT
Python-based machine learning; document processing and retrieval-augmented generation concepts; FastAPI-based application development; model evaluation and deployment practices. These are development areas and are not presented as completed production experience.
`;

const README_CONTENT = `Adoki, Maxwell Dagogo — Portfolio & Curriculum Vitae Archive

Contents:
- server.ts                    Express production & ZIP server
- index.html, src/, public/    Complete React + TypeScript + Tailwind portfolio website source & photos
- package.json, tsconfig.json, vite.config.ts, metadata.json, .env.example, .gitignore
- CV-Adoki-Maxwell-Dagogo.txt  Updated technical Curriculum Vitae
- public/Adoki-Maxwell-Dagogo-CV.pdf and .docx  Downloadable CV formats

Local & Render Deployment:
1. Build: npm install && npm run build
2. Start: NODE_ENV=production npm start
`;

async function startServer() {
  const app = express();

  app.get('/api/portfolio/download-zip', async (_req: Request, res: Response) => {
    try {
      const zip = new JSZip();
      const rootFolder = zip.folder('adoki-maxwell-portfolio');
      if (!rootFolder) {
        res.status(500).json({ error: 'Unable to initialize ZIP folder.' });
        return;
      }

      const files = collectPortfolioFiles();
      for (const file of files) {
        const content = fs.readFileSync(file.absolutePath);
        rootFolder.file(file.relativePath, content);
      }

      rootFolder.file('CV-Adoki-Maxwell-Dagogo.txt', CV_TEXT_CONTENT);
      rootFolder.file('README.txt', README_CONTENT);

      const zipBuffer = await zip.generateAsync({
        type: 'nodebuffer',
        compression: 'DEFLATE',
        compressionOptions: { level: 6 },
      });

      res.setHeader('Content-Type', 'application/zip');
      res.setHeader('Content-Disposition', 'attachment; filename="adoki-maxwell-portfolio.zip"');
      res.setHeader('Content-Length', String(zipBuffer.length));
      res.setHeader('Cache-Control', 'no-store');
      res.send(zipBuffer);
    } catch {
      res.status(500).json({ error: 'Failed to generate portfolio ZIP archive.' });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(BASE_DIR, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
