import { pipelineRows } from '@/lib/content';

const COLUMNS =
  'lg:grid lg:grid-cols-[minmax(0,1fr)_15rem_minmax(0,1.15fr)_minmax(0,1.15fr)] lg:gap-x-10';

/** Where a slice of the sorted readings lands. Grey until it does. */
function Rule() {
  return (
    <div
      data-rule
      aria-hidden="true"
      className="relative -z-20 h-1.5 bg-[#D3DCE1]"
    />
  );
}

export default function PipelineTable() {
  return (
    <section
      id="pipelines"
      aria-labelledby="pipelines-title"
      className="shell pb-24 pt-10 md:pb-32"
    >
      <div className="bg-steel text-graphite flex w-fit flex-col gap-3 text-sm sm:flex-row sm:items-center sm:gap-5 lg:ml-auto">
        <p>
          Sample wall-thickness readings. Scroll, and they sort into the table.
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <span>10 mm</span>
          <span className="heat-scale h-2 w-28" aria-hidden="true" />
          <span>5 mm</span>
        </div>
      </div>

      <h2
        id="pipelines-title"
        className="type-wide mt-14 max-w-[16ch] text-[clamp(2rem,4.4vw,3.5rem)] md:mt-20"
      >
        What went in, and what came out
      </h2>

      <div role="table" aria-labelledby="pipelines-title" className="mt-12">
        <div role="rowgroup" className="max-lg:sr-only">
          <div role="row" className={`${COLUMNS} text-graphite pb-3 text-sm`}>
            <span role="columnheader">Went in</span>
            <span role="columnheader">How much</span>
            <span role="columnheader">Came out</span>
            <span role="columnheader">Result</span>
          </div>
        </div>
        <div role="rowgroup">
          {pipelineRows.map(row => (
            <div key={row.input}>
              <Rule />
              <div
                role="row"
                className={`${COLUMNS} flex flex-col gap-3 py-7 lg:items-baseline lg:py-8`}
              >
                <span
                  role="cell"
                  className="text-xl font-semibold leading-snug"
                >
                  {row.input}
                </span>
                <span role="cell" className="flex items-baseline gap-2">
                  <span className="type-figure text-[2.75rem]">
                    {row.volume}
                  </span>
                  <span className="text-graphite">{row.unit}</span>
                </span>
                <span role="cell" className="max-w-[38ch]">
                  {row.output}
                </span>
                <span role="cell" className="max-w-[38ch] font-semibold">
                  {row.result}
                </span>
              </div>
            </div>
          ))}
          <Rule />
        </div>
      </div>
    </section>
  );
}
