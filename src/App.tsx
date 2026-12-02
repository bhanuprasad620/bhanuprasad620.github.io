import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ShowreelSection } from './components/ShowreelSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { PROFILE } from './data/profile';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-canvas text-[#F4F4F5]">
      <Navbar />
      <main>
        <Hero />
        <ShowreelSection />
        <ProjectsSection />
        <SkillsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <footer className="border-t border-white/[0.06] py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 text-xs text-[#71717A] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} — {PROFILE.title}
          </p>
          <div className="flex items-center gap-5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F4F4F5]"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F4F4F5]"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.itchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F4F4F5]"
            >
              itch.io
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
