import { Download } from 'lucide-react';
import CopyEmail from '@/components/sections/CopyEmail';
import { personalInfo } from '@/lib/content';

const links = [
  { label: 'LinkedIn', href: personalInfo.linkedin },
  { label: 'GitHub', href: personalInfo.github },
  { label: 'WhatsApp', href: personalInfo.whatsapp },
];

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-ink text-panel"
    >
      <div className="shell grid gap-16 py-24 md:py-32 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <div>
          <h2
            id="contact-title"
            className="type-wide max-w-[13ch] text-[clamp(2.25rem,5.6vw,4.75rem)]"
          >
            Hiring for data engineering?
          </h2>
          <p className="mt-7 max-w-[46ch] text-xl leading-normal">
            {personalInfo.availability}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <CopyEmail />
            <a
              href={personalInfo.cv}
              download={personalInfo.cvFileName}
              className="btn btn-bright"
            >
              <Download size={18} aria-hidden="true" />
              Download CV
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-14 lg:items-end">
          <ul className="flex flex-wrap gap-x-7 gap-y-3 text-lg lg:flex-col lg:items-end">
            <li className="max-lg:basis-full">
              <a
                href={`tel:${personalInfo.phone.replace(/\s/g, '')}`}
                className="text-link"
              >
                {personalInfo.phone}
              </a>
            </li>
            {links.map(link => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <p
            aria-hidden="true"
            className="sign font-signature whitespace-nowrap text-[clamp(3.5rem,7vw,5.5rem)] leading-none"
          >
            Ahmed Seddik
          </p>
        </div>
      </div>
    </section>
  );
}
