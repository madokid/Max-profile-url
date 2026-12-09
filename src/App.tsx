import { ContactFooter } from './components/ContactFooter';
import { ExperienceSection } from './components/ExperienceSection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { SelectedProjectsBento } from './components/SelectedProjectsBento';
import { SkillsAndCredentials } from './components/SkillsAndCredentials';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#09090B]">
      <Navbar />
      <main>
        <Hero />
        <SelectedProjectsBento />
        <ExperienceSection />
        <SkillsAndCredentials />
      </main>
      <ContactFooter />
    </div>
  );
}
