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

const CV_TEXT_CONTENT = `ADOKI, MAXWELL DAGOGO
Phone: +2347031510577
Email: maxwelladoki@yahoo.com
Location: Port Harcourt, Rivers State, Nigeria

PROFESSIONAL SUMMARY
To work in a challenging organization where career development is encouraged and professionalism enhanced.
- Good collaborative skills
- Microsoft Office / Resume compliant
- Health Safety and Environment (HSE) skills
- Good marketing and leadership skills
- Software development (Python, Golang, HTML, SQL, VS Code, Terminal, GitHub, Gitea)
- Web hosting and deployment skills
- Ability to work under pressure with minimum supervision
- Visual study and quick learning skills
- Adobe and Canva graphics skills
- Slack software compliant
- Artificial Intelligence prompting skills
- Debugging and software testing skills

WORK EXPERIENCE
1. In-Person AI Engineering Intern — Talent Nation, Nigeria (July 2026)
   - Learning by studying Artificial Intelligence and earning according to progression.
   - Project-based assessment utilizing backend and frontend build tools.
   - Problem-sharing for problem-solving techniques via interpersonal collaboration.
   - Joined a team to build an Application Programming Interface (API) key generator.
   - Prompting Gemini, ChatGPT, and Claude AI for learning.
   - Utilizing Python, HTML, CSS, React Native, JavaScript, APIs, data structures, and packages.

2. Hybrid Insurance Advisor & Client Acquisition Officer — Leadway Assurance Ltd., Rivers State (2021 – Present)
   - Embarked on corporate sales of Insurance policies and pension plans.
   - Rendered technical assistance on how to use the Leadway Sales Application.
   - Utilized CRM tools for product showcase to prospects.
   - Utilized Policy Administration System (PAS), SaaS, Cloud-based UCaaS (Zoom, Google Teams), and Leadway Sales App.
   - Engaged in wealth protection planning for key clients and general pension/insurance consultancy.

3. Remote Graphics Artist / Project Intern — Google by Andela (2018 – 2020)
   - Participated in backend graphics designs for Facebook Developer Circles.
   - Collaborated in a team to build a COVID-19 estimator.
   - Utilized Slack, GitHub, MS-DOS, Terminal, CorelDraw, social media, and Google Docs.

VOLUNTEER & EARLY WORK EXPERIENCE
- Trader / Creator — Binance Cryptocurrency Application (2021 – 2026)
- Project Student — Learn2Earn Trials, Nigeria (March 2026): Go programming language, Gitea, VS Code, Terminal IDEs, hackathons
- Account Opening Agent (Contract) — Owajima Amah (Access Bank Plc.) (2011)
- Member, Computer Club — Bereton College, Port Harcourt, Rivers State (2011)

EDUCATION
- B.Sc. in Microbiology — University of Port Harcourt (2006 – 2010)
- West African Examination Council / NECO — Bereton College, Port Harcourt (1998 – 2004)
- First School Leaving Certificate — Bereton Montessori Nursery and Primary School, PHC (1990 – 1997)

PROFESSIONAL TRAININGS / CERTIFICATIONS
- Multimedia Certificate, NIIT (2025)
- Chartered Insurance Institute of Nigeria (CIIN) (2022)
- Certificate of Participation, Facebook/Andela #BuildforSDG Challenge (2020)
- CyberDiplomacy Certificate of Completion, United Nations (2020)
- COVID-19 Certificate, Mohammed Bin Rashid University of Medicine (2020)
- Associate Member African Business School (Am.ABS) (2016)
- Health Safety and Environment Certificate (HSE III) (2016)
- Certified Associate in Project Management (CAPM) (2016)
- National Youth Service Corps Certificate (NYSC) (2014)
- Award of Merit, Niger State Governorship Board (2014)
- Certificate of Achievement, Project Citizen (CIVITAS, US Dept. of State) (2000)

REFERENCES
Available upon request.
`;

const README_CONTENT = `Adoki, Maxwell Dagogo — Portfolio & Curriculum Vitae Archive

Contents:
- server.ts                    Express production & ZIP server
- index.html, src/, public/    Complete React + TypeScript + Tailwind portfolio website source & photos
- package.json, tsconfig.json, vite.config.ts, metadata.json, .env.example, .gitignore
- CV-Adoki-Maxwell-Dagogo.txt  Plain-text Curriculum Vitae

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
