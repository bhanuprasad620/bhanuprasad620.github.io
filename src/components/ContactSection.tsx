import React from 'react';
import { Download, Gamepad2, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/profile';

export const ContactSection: React.FC = () => {
  const isEmailPlaceholder = PROFILE.email.startsWith('[');
  const isPhonePlaceholder = PROFILE.phone.startsWith('[');
  const isLocationPlaceholder = PROFILE.location.startsWith('[');
  const telHref = `tel:${PROFILE.phone.replace(/\s+/g, '')}`;

  return (
    <section
      id="contact"
      className="mx-auto max-w-5xl border-t border-white/[0.06] px-6 py-20 md:py-28"
    >
      <div className="rounded-2xl border border-white/[0.08] bg-surface p-8 sm:p-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">Contact</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F4F5]">
              Open to Game Developer Internships
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Looking for a Junior Unity Game Developer intern who ships playable builds and writes
              structured C# gameplay systems? Feel free to reach out or explore my repositories and
              published games.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={PROFILE.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Bhanu_Prasad_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-[#0B0C0F] transition-colors hover:bg-accent-hover"
              >
                <Download className="h-4 w-4" />
                Download Resume (PDF)
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-surface-elevated px-4 py-2.5 text-sm font-medium text-[#F4F4F5] transition-colors hover:border-white/30"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={PROFILE.itchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-surface-elevated px-4 py-2.5 text-sm font-medium text-[#F4F4F5] transition-colors hover:border-white/30"
              >
                <Gamepad2 className="h-4 w-4" />
                itch.io
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-surface-elevated px-4 py-2.5 text-sm font-medium text-[#F4F4F5] transition-colors hover:border-white/30"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </div>

          <div className="space-y-3.5 rounded-xl border border-white/[0.06] bg-[#0E1014] p-5 text-sm lg:col-span-5">
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#71717A]">
                  Gmail
                </p>
                {isEmailPlaceholder ? (
                  <p className="mt-0.5 text-[#A1A1AA]">{PROFILE.email}</p>
                ) : (
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-0.5 text-[#F4F4F5] transition-colors hover:text-accent"
                  >
                    {PROFILE.email}
                  </a>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-white/[0.06] pt-3.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#71717A]">
                  Phone
                </p>
                {isPhonePlaceholder ? (
                  <p className="mt-0.5 text-[#A1A1AA]">{PROFILE.phone}</p>
                ) : (
                  <a
                    href={telHref}
                    className="mt-0.5 text-[#F4F4F5] transition-colors hover:text-accent"
                  >
                    {PROFILE.phone}
                  </a>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-white/[0.06] pt-3.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#71717A]">
                  Location
                </p>
                <p
                  className={`mt-0.5 ${isLocationPlaceholder ? 'text-[#A1A1AA]' : 'text-[#F4F4F5]'}`}
                >
                  {PROFILE.location}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
