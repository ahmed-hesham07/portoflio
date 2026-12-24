import { personalInfo } from '@/lib/content';

export default function Footer() {
  return (
    <footer className="bg-ink text-mist">
      <div className="shell">
        <div className="border-panel/15 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t py-7 text-sm">
          <p>
            © {new Date().getFullYear()} {personalInfo.name}. All rights
            reserved.
          </p>
          <p>
            {personalInfo.location}. {personalInfo.languages}.
          </p>
        </div>
      </div>
    </footer>
  );
}
