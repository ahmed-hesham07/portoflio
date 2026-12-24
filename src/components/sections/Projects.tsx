import Link from 'next/link';
import TenantDemo from '@/components/sections/TenantDemo';
import { projects, smallProjects } from '@/lib/content';

const [nucleus, ...studies] = projects;

export default function Projects() {
  return (
    <section id="projects" aria-label="Projects">
      <div className="bg-ink text-panel">
        <div className="shell grid gap-14 py-20 md:py-28 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <div>
            <h2 className="type-wide text-[clamp(2.5rem,6vw,5rem)]">
              {nucleus.name}
            </h2>
            <p className="mt-7 max-w-[46ch] text-xl leading-normal">
              {nucleus.summary}
            </p>
            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-6">
              {nucleus.facts.map(fact => (
                <div key={fact.label} className="flex flex-col-reverse gap-1">
                  <dt className="text-mist text-sm">{fact.label}</dt>
                  <dd className="type-figure text-5xl">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-11 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link
                href={`/projects/${nucleus.slug}`}
                className="btn btn-bright"
              >
                Read the case study
              </Link>
              {nucleus.liveUrl && (
                <a
                  href={nucleus.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  Visit thenucleus.app
                </a>
              )}
            </div>
          </div>
          <TenantDemo />
        </div>
      </div>

      <div className="shell flex flex-col gap-20 py-24 md:gap-24 md:py-32">
        {studies.map(project => (
          <article
            key={project.slug}
            className="grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-20"
          >
            <div>
              <h3 className="type-wide text-[clamp(2rem,4.4vw,3.5rem)]">
                <Link
                  href={`/projects/${project.slug}`}
                  className="decoration-heat-yellow decoration-[6px] underline-offset-[0.16em] hover:underline"
                >
                  {project.name}
                </Link>
              </h3>
              <p className="mt-6 max-w-[54ch] text-lg">{project.summary}</p>
              <Link
                href={`/projects/${project.slug}`}
                className="text-link mt-6 inline-block"
              >
                Read the case study
              </Link>
            </div>
            <dl className="flex flex-col gap-5 self-end">
              {project.facts.map(fact => (
                <div
                  key={fact.label}
                  className="grid grid-cols-[6.5rem_1fr] items-baseline gap-4"
                >
                  <dd className="type-figure order-first text-4xl">
                    {fact.value}
                  </dd>
                  <dt className="text-graphite">{fact.label}</dt>
                </div>
              ))}
            </dl>
          </article>
        ))}

        <div className="grid gap-14 md:grid-cols-2 lg:gap-20">
          {smallProjects.map(project => (
            <article key={project.name}>
              <h3 className="text-2xl font-bold leading-tight">
                {project.name}
              </h3>
              <p className="mt-4 max-w-[56ch]">{project.summary}</p>
              <p className="mt-4 font-semibold">{project.result}</p>
              <p className="text-graphite mt-1">
                Built with {project.stack.slice(0, -1).join(', ')} and{' '}
                {project.stack[project.stack.length - 1]}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
