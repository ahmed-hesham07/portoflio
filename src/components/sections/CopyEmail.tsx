'use client';

import { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { personalInfo } from '@/lib/content';

export default function CopyEmail() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2400);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  return (
    <div className="bg-ink-soft flex min-h-12 items-center rounded-md">
      <a
        href={`mailto:${personalInfo.email}`}
        className="px-5 py-3 font-semibold hover:underline"
      >
        {personalInfo.email}
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? 'Email address copied' : 'Copy email address'}
        className="border-panel/20 hover:bg-panel hover:text-ink flex min-h-12 min-w-12 cursor-pointer items-center justify-center rounded-r-md border-l transition-colors"
      >
        {copied ? (
          <Check size={18} aria-hidden="true" />
        ) : (
          <Copy size={18} aria-hidden="true" />
        )}
      </button>
      <span role="status" className="sr-only">
        {copied ? 'Email address copied' : ''}
      </span>
    </div>
  );
}
