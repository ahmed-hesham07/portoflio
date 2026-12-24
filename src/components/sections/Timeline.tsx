import { timeline, timelineRange } from '@/lib/content';
import { cn } from '@/lib/utils';

const months = ([year, month]: [number, number]) => year * 12 + month;
const first = months(timelineRange.start);
const total = months(timelineRange.end) - first;
const percent = (date: [number, number]) =>
  `${((months(date) - first) / total) * 100}%`;

const years = [2024, 2025, 2026, 2027, 2028];

/** Study, work and the open internship slot, drawn to scale by month. */
export default function Timeline() {
  return (
    <div className="mt-14">
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 right-0 lg:left-[300px]"
        >
          {years.map(year => (
            <span
              key={year}
              className="bg-rule absolute inset-y-0 w-px"
              style={{ left: percent([year, 1]) }}
            />
          ))}
        </div>
        <ol className="flex flex-col gap-5 lg:gap-4">
          {timeline.map(entry => (
            <li
              key={entry.label}
              className="relative grid gap-2 lg:grid-cols-[300px_1fr] lg:items-center lg:gap-0"
            >
              <div className="max-lg:bg-panel flex flex-wrap gap-x-3 leading-tight max-lg:w-fit max-lg:pr-2 lg:flex-col">
                <span className="font-semibold">{entry.label}</span>
                <span className="text-graphite text-sm">{entry.dates}</span>
              </div>
              <div className="h-7 lg:h-11">
                <div
                  className={cn(
                    'draw-bar h-full rounded-[3px]',
                    entry.kind === 'study' && 'bg-rule',
                    entry.kind === 'work' && 'bg-ink',
                    entry.kind === 'open' && 'bg-heat-yellow'
                  )}
                  style={{
                    marginLeft: percent(entry.start),
                    width: `${((months(entry.end) - months(entry.start)) / total) * 100}%`,
                  }}
                />
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div aria-hidden="true" className="relative mt-3 h-6 lg:ml-[300px]">
        {years.map(year => (
          <span
            key={year}
            className="type-figure text-graphite absolute text-sm"
            style={year === 2028 ? { right: 0 } : { left: percent([year, 1]) }}
          >
            {year}
          </span>
        ))}
      </div>
    </div>
  );
}
