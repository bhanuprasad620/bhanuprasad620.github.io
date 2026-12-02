import React from 'react';
import { ArrowDownRight, Download, Gamepad2, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/profile';

export const Hero: React.FC = () => {
  return (
    <section id="top" className="mx-auto max-w-5xl px-6 pb-16 pt-20 md:pb-24 md:pt-28">
      <div className="max-w-3xl">
        <p className="animate-fade-up font-mono text-xs uppercase tracking-[0.18em] text-accent">
          {PROFILE.title}
        </p>

        <h1 className="animate-fade-up delay-100 mt-4 font-display text-4xl font-semibold tracking-tight text-[#F4F4F5] sm:text-5xl md:text-[3.5rem] md:leading-[1.08]">
          {PROFILE.heroHeading}
        </h1>

        <p className="animate-fade-up delay-200 mt-6 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
          {PROFILE.heroIntro}
        </p>

        <div className="animate-fade-up delay-300 mt-9 flex flex-wrap items-center gap-3.5">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-[#0B0C0F] transition-colors hover:bg-accent-hover"
          >
            View My Projects
            <ArrowDownRight className="h-4 w-4" />
          </a>

          <a
            href={PROFILE.resumePdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            download="Bhanu_Prasad_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-surface px-5 py-3 text-sm font-medium text-[#F4F4F5] transition-colors hover:border-white/30 hover:bg-surface-elevated"
          >
            <Download className="h-4 w-4 text-accent" />
            Download Resume
          </a>
        </div>

        <div className="animate-fade-up delay-300 mt-8 flex flex-wrap items-center gap-6 border-t border-white/[0.07] pt-6 text-sm text-[#A1A1AA]">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-[#F4F4F5]"
          >
            <Github className="h-4 w-4 text-[#71717A]" />
            <span>GitHub</span>
            <span className="font-mono text-xs text-[#71717A]">/bhanuprasad620</span>
          </a>

          <a
            href={PROFILE.itchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-[#F4F4F5]"
          >
            <Gamepad2 className="h-4 w-4 text-[#71717A]" />
            <span>itch.io</span>
            <span className="font-mono text-xs text-[#71717A]">bhanuprasad620.itch.io</span>
          </a>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-[#F4F4F5]"
          >
            <Linkedin className="h-4 w-4 text-[#71717A]" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </section>
  );
};
