import React from 'react';
import { Film } from 'lucide-react';
import { SHOWREEL } from '../data/profile';
import { VideoPlayer } from './VideoPlayer';

export const ShowreelSection: React.FC = () => {
  return (
    <section
      id="showreel"
      className="mx-auto max-w-5xl border-t border-white/[0.06] px-6 py-16 md:py-20"
    >
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-accent">
            <Film className="h-3.5 w-3.5" />
            Gameplay Showreel
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F4F4F5] sm:text-3xl">
            In-Engine Gameplay Footage
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">{SHOWREEL.subtitle}</p>
      </div>

      <VideoPlayer
        src={SHOWREEL.videoSrc}
        poster={SHOWREEL.posterSrc}
        title={SHOWREEL.title}
        durationLabel={SHOWREEL.durationLabel}
        chapters={SHOWREEL.chapters}
      />
    </section>
  );
};
