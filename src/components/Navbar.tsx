import React, { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

const NAV_LINKS = [
  { href: '#showreel', label: 'Showreel' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#0B0C0F]/85 backdrop-blur-md">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4"
      >
        <a
          href="#top"
          className="font-display text-sm font-semibold tracking-tight text-[#F4F4F5] transition-colors hover:text-accent"
        >
          {PROFILE.name}
          <span className="ml-2 hidden font-mono text-xs font-normal text-[#71717A] sm:inline">
            / Unity &amp; C#
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#A1A1AA] transition-colors hover:text-[#F4F4F5]"
            >
              {link.label}
            </a>
          ))}
          <a
            href={PROFILE.resumePdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            download="Bhanu_Prasad_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-md border border-white/15 px-3 py-1.5 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-accent/60 hover:text-accent"
          >
            <Download className="h-3.5 w-3.5" />
            Resume
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          className="flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-[#D4D4D8] md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-t border-white/[0.06] bg-[#0B0C0F] px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 text-sm text-[#A1A1AA] transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href={PROFILE.resumePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Bhanu_Prasad_Resume.pdf"
              className="mt-2 inline-flex w-fit items-center gap-2 rounded-md border border-white/15 px-3.5 py-2 text-xs font-medium text-[#F4F4F5]"
            >
              <Download className="h-3.5 w-3.5" />
              Download Resume (PDF)
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
