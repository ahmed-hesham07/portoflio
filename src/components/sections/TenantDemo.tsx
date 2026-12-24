'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

const COMPANIES = ['Company A', 'Company B'] as const;

const ROWS = [
  { company: 0, asset: 'Vessel 101', reading: '9.8' },
  { company: 1, asset: 'Tank 12', reading: '7.4' },
  { company: 1, asset: 'Pipeline 3', reading: '9.6' },
  { company: 0, asset: 'Vessel 102', reading: '6.1' },
  { company: 0, asset: 'Tank 7', reading: '9.9' },
  { company: 1, asset: 'Vessel 220', reading: '8.8' },
  { company: 0, asset: 'Pipeline 9', reading: '8.2' },
  { company: 1, asset: 'Tank 15', reading: '5.3' },
];

/** Shows row-level security: the query stays the same, the rows do not. */
export default function TenantDemo() {
  const [company, setCompany] = useState(0);
  const count = ROWS.filter(r => r.company === company).length;

  return (
    <div className="bg-ink-soft self-center rounded-xl p-6 sm:p-8">
      <p className="text-lg font-semibold">
        Same table, same query. Switch company to see who gets which rows.
      </p>

      <div
        role="group"
        aria-label="Signed in as"
        className="bg-ink relative mt-6 grid grid-cols-2 rounded-md p-1"
      >
        <span
          aria-hidden="true"
          className="bg-panel ease-settle absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-[4px] transition-transform duration-300"
          style={{ transform: `translateX(${company * 100}%)` }}
        />
        {COMPANIES.map((name, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={company === i}
            onClick={() => setCompany(i)}
            className={cn(
              'relative min-h-11 cursor-pointer rounded-[4px] px-3 font-semibold transition-colors duration-200',
              company === i ? 'text-ink' : 'text-mist hover:text-panel'
            )}
          >
            {name}
          </button>
        ))}
      </div>

      <p className="font-code text-mist mt-6 text-sm">
        SELECT asset, thickness_mm FROM readings;
      </p>

      <div className="mt-4 min-h-[196px]">
        {ROWS.map(row => {
          const visible = row.company === company;
          return (
            <div
              key={row.asset}
              data-visible={visible}
              aria-hidden={!visible}
              className="tenant-row"
            >
              <div>
                <div className="border-panel/15 flex h-12 items-center justify-between border-t">
                  <span>{row.asset}</span>
                  <span className="type-figure text-xl">{row.reading}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <p
        aria-live="polite"
        className="border-panel/15 text-mist border-t pt-4 text-sm"
      >
        {COMPANIES[company]} gets {count} of {ROWS.length} sample rows. In The
        Nucleus, PostgreSQL row-level security enforces this inside the
        database.
      </p>
    </div>
  );
}
