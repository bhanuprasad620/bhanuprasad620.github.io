import React from 'react';
import { GraduationCap, Target } from 'lucide-react';
import { PROFILE } from '../data/profile';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="mx-auto max-w-5xl border-t border-white/[0.06] px-6 py-20 md:py-24"
    >
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">About Me</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F4F5]">
            Focused on Gameplay Mechanics &amp; Clean Unity Systems
          </h2>
        </div>

        <div className="space-y-5 text-sm leading-relaxed text-[#A1A1AA] sm:text-base lg:col-span-7">
          <p className="text-[#D4D4D8]">
            I am a B.Tech student in{' '}
            <span className="font-medium text-[#F4F4F5]">Game Design Technologies</span> at{' '}
            <span className="font-medium text-[#F4F4F5]">{PROFILE.college}</span>, graduating in{' '}
            <span className="font-medium text-[#F4F4F5]">{PROFILE.graduationYear}</span>.
          </p>

          <p>
            My work centers on Unity game development and C# gameplay programming—building
            responsive player controllers, procedural level systems, object-pooled entities, combat
            loops, and clean UI flows. Through personal projects like{' '}
            <span className="text-[#F4F4F5]">Squad Runner</span> (3D mobile arcade runner) and{' '}
            <span className="text-[#F4F4F5]">HyperRun</span> (2D WebGL &amp; Windows endless
            runner), I practice taking mechanics from initial prototype to published build.
          </p>

          <p>
            I am currently looking to join a game development studio as a{' '}
            <span className="text-[#F4F4F5]">Junior Unity Game Developer Intern</span> where I can
            contribute modular C# gameplay code, learn production workflows from experienced
            engineers, and keep sharpening my craft.
          </p>

          <div className="grid gap-4 pt-4 sm:grid-cols-2">
            <div className="rounded-xl border border-white/[0.08] bg-surface p-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-accent">
                <GraduationCap className="h-4 w-4" />
                Education
              </div>
              <p className="mt-2 text-sm font-medium text-[#F4F4F5]">{PROFILE.degree}</p>
              <p className="mt-1 text-xs text-[#A1A1AA]">{PROFILE.college}</p>
              <p className="mt-1 font-mono text-xs text-[#71717A]">
                Expected Graduation: {PROFILE.graduationYear}
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-surface p-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-accent">
                <Target className="h-4 w-4" />
                Career Goal
              </div>
              <p className="mt-2 text-sm font-medium text-[#F4F4F5]">
                Game Developer Internship
              </p>
              <p className="mt-1 text-xs text-[#A1A1AA]">
                Unity &amp; C# Gameplay Programming, Player Systems, 2D/3D Prototyping
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
