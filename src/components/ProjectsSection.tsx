import React, { useState } from 'react';
import { Code2, ExternalLink, Gamepad2, Github, Layers, X } from 'lucide-react';
import { PROJECTS, ProjectScreenshot } from '../data/profile';
import { VideoPlayer } from './VideoPlayer';

export const ProjectsSection: React.FC = () => {
  const [lightbox, setLightbox] = useState<ProjectScreenshot | null>(null);

  return (
    <section
      id="projects"
      className="mx-auto max-w-5xl border-t border-white/[0.06] px-6 py-20 md:py-28"
    >
      <div className="mb-14 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
          Featured Projects
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F4F5] sm:text-4xl">
          Published Unity Games &amp; Case Studies
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
          Complete games designed, coded in C#, and shipped across Android, HTML5 WebGL, and
          Windows. Each case study includes authentic gameplay footage and system breakdowns.
        </p>
      </div>

      <div className="space-y-16 md:space-y-24">
        {PROJECTS.map((project, index) => (
          <article
            key={project.id}
            className="overflow-hidden rounded-2xl border border-white/[0.08] bg-surface"
          >
            {/* Header Bar */}
            <div className="flex flex-col justify-between gap-5 border-b border-white/[0.07] p-6 sm:p-8 lg:flex-row lg:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-[#A1A1AA]">
                  <span className="text-accent">0{index + 1}</span>
                  <span className="text-white/20">/</span>
                  <span>{project.platform}</span>
                  <span className="text-white/20">·</span>
                  <span>{project.engine}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F4F4F5] sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-[#A1A1AA]">{project.subtitle}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={project.itchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-xs font-semibold text-[#0B0C0F] transition-colors hover:bg-accent-hover"
                >
                  <Gamepad2 className="h-4 w-4" />
                  {project.itchCtaLabel}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-surface-elevated px-4 py-2.5 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-white/30"
                >
                  <Github className="h-4 w-4" />
                  Source Code
                </a>
              </div>
            </div>

            {/* Body */}
            <div className="space-y-8 p-6 sm:p-8">
              {/* Individual Gameplay Showcase Video */}
              <VideoPlayer
                src={project.videoSrc}
                poster={project.posterSrc}
                title={`${project.title} Gameplay Showcase`}
                durationLabel={project.durationLabel}
              />

              {/* Overview & Tech Tags */}
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-7">
                  <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-[#71717A]">
                    Overview
                  </h4>
                  <p className="text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
                    {project.summary}
                  </p>

                  <div className="pt-2">
                    <h4 className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#71717A]">
                      <Layers className="h-3.5 w-3.5 text-accent" />
                      Core Gameplay Mechanics
                    </h4>
                    <ul className="space-y-2 text-sm text-[#A1A1AA]">
                      {project.mechanics.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* C# Engineering Architecture */}
                <div className="space-y-4 lg:col-span-5">
                  <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#71717A]">
                    <Code2 className="h-3.5 w-3.5 text-accent" />
                    C# Systems &amp; Architecture
                  </h4>
                  <div className="space-y-3">
                    {project.engineeringHighlights.map((highlight) => (
                      <div
                        key={highlight.system}
                        className="rounded-xl border border-white/[0.06] bg-[#0E1014] p-4"
                      >
                        <p className="text-xs font-semibold text-[#F4F4F5]">{highlight.system}</p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                          {highlight.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tech Stack Chips */}
              <div className="flex flex-wrap gap-2 border-t border-white/[0.06] pt-6">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/[0.08] bg-[#0E1014] px-2.5 py-1 font-mono text-[11px] text-[#D4D4D8]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Actual In-Game Screenshots */}
              {project.screenshots.length > 0 && (
                <div className="border-t border-white/[0.06] pt-6">
                  <h4 className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-[#71717A]">
                    In-Game Captures
                  </h4>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                    {project.screenshots.map((shot) => (
                      <button
                        key={shot.src}
                        type="button"
                        onClick={() => setLightbox(shot)}
                        className="group overflow-hidden rounded-lg border border-white/[0.08] bg-[#0B0C0F] text-left transition-colors hover:border-accent/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden bg-[#07080A]">
                          <img
                            src={shot.src}
                            alt={shot.alt}
                            loading="lazy"
                            className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <p className="line-clamp-2 px-2.5 py-2 text-[11px] leading-snug text-[#A1A1AA]">
                          {shot.caption}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Screenshot Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.caption}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-xl border border-white/15 bg-[#0E1014]"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close screenshot preview"
              className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white hover:text-accent"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={lightbox.src}
              alt={lightbox.alt}
              className="max-h-[78vh] w-auto object-contain"
            />
            <p className="border-t border-white/[0.08] px-4 py-3 text-xs text-[#D4D4D8]">
              {lightbox.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
