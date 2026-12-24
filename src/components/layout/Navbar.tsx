'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Download, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { personalInfo } from '@/lib/content';

const links = [
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Skills', id: 'skills' },
  { label: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('');

  // Mark the section that crosses the middle of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          const { id } = entry.target;
          if (entry.isIntersecting) setCurrent(id);
          else setCurrent(now => (now === id ? '' : now));
        }
      },
      { rootMargin: '-45% 0px -54% 0px' }
    );
    for (const { id } of links) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="bg-steel sticky top-0 z-50">
      <nav
        aria-label="Main"
        className="shell flex h-[72px] items-center justify-between gap-6"
      >
        <Link href="/#top" className="text-lg font-bold">
          Ahmed Seddik
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map(link => (
            <li key={link.id}>
              <Link
                href={`/#${link.id}`}
                aria-current={current === link.id ? 'true' : undefined}
                className="after:bg-ink after:ease-settle relative py-2 after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current]:after:scale-x-100"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={personalInfo.cv}
            download={personalInfo.cvFileName}
            aria-label="Download CV"
            className="btn btn-solid min-h-11 px-4 py-2 text-base"
          >
            <Download size={17} aria-hidden="true" />
            CV
          </a>
          <button
            type="button"
            onClick={() => setOpen(v => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="-mr-2 flex size-11 cursor-pointer items-center justify-center md:hidden"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        inert={!open}
        className={cn(
          'bg-steel ease-settle absolute inset-x-0 top-full grid transition-[grid-template-rows] duration-300 md:hidden',
          open
            ? 'grid-rows-[1fr] shadow-[0_18px_30px_-18px_rgba(18,48,63,0.5)]'
            : 'grid-rows-[0fr]'
        )}
      >
        <ul className="shell overflow-hidden">
          {links.map(link => (
            <li key={link.id} className="last:pb-4">
              <Link
                href={`/#${link.id}`}
                onClick={() => setOpen(false)}
                className="block py-3 text-2xl font-semibold"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
