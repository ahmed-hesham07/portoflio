import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';
import { projects } from '@/lib/content';

export function generateStaticParams() {
  return projects.map(p => ({ slug: p.slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.name}, by Ahmed Seddik`,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const index = projects.findIndex(p => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <Navbar />
      <main>
        <header className="shell pb-16 pt-10 md:pb-24 md:pt-16">
          <Link href="/#projects" className="text-link">
            All projects
          </Link>
          <div className="mt-10 grid items-end gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
            <div>
              <h1 className="type-wide text-[clamp(2.75rem,7.4vw,6.5rem)] leading-[0.95]">
                {project.name}
              </h1>
              <p className="mt-8 max-w-[44ch] text-[clamp(1.25rem,1.9vw,1.6rem)] font-medium leading-snug">
                {project.problem}
              </p>
            </div>
            {project.image && (
              <div className="relative h-[260px] w-full max-w-[420px] overflow-hidden rounded-xl bg-white lg:h-[340px] lg:justify-self-end">
                <Image
                  src={project.image}
                  alt={`${project.name} logo`}
                  fill
                  priority
                  sizes="420px"
                  className="object-cover"
                />
              </div>
            )}
          </div>
        </header>

        <div className="bg-panel">
          <div className="shell grid gap-16 py-20 md:py-28 lg:grid-cols-[1fr_1.9fr] lg:gap-20">
            <aside className="flex flex-col gap-10 lg:sticky lg:top-28 lg:self-start">
              <dl className="flex flex-wrap gap-x-10 gap-y-6 lg:flex-col">
                {project.facts.map(fact => (
                  <div key={fact.label} className="flex flex-col-reverse gap-1">
                    <dt className="text-graphite">{fact.label}</dt>
                    <dd className="type-figure text-5xl">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <div>
                <h2 className="text-graphite">When</h2>
                <p className="font-medium">{project.period}</p>
              </div>
              <div>
                <h2 className="text-graphite">Built with</h2>
                <p className="max-w-[34ch] font-medium">
                  {project.stack.join(', ')}
                </p>
              </div>
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-solid self-start"
                >
                  Visit {new URL(project.liveUrl).hostname}
                </a>
              ) : (
                <p className="text-graphite max-w-[34ch] text-sm">
                  The code and live environment are private under a client
                  contract.
                </p>
              )}
            </aside>

            <div className="flex max-w-[68ch] flex-col gap-14">
              <section>
                <h2 className="text-2xl font-bold">Overview</h2>
                <p className="mt-4 text-lg">{project.description}</p>
              </section>
              <section>
                <h2 className="text-2xl font-bold">What I built</h2>
                <ul className="marker:text-graphite mt-4 flex list-disc flex-col gap-3 pl-5">
                  {project.highlights.map(highlight => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </section>
              <section>
                <h2 className="text-2xl font-bold">How it fits together</h2>
                <p className="mt-4">{project.architecture}</p>
              </section>
              <section>
                <h2 className="text-2xl font-bold">What I learned</h2>
                <p className="mt-4">{project.whatILearned}</p>
              </section>
            </div>
          </div>
        </div>

        <Link
          href={`/projects/${next.slug}`}
          className="bg-ink text-panel group block"
        >
          <div className="shell py-16 md:py-24">
            <p className="text-mist">Next project</p>
            <p className="type-wide decoration-heat-yellow mt-3 text-[clamp(2.25rem,5.6vw,4.75rem)] decoration-[6px] underline-offset-[0.16em] group-hover:underline">
              {next.name}
            </p>
          </div>
        </Link>
      </main>
      <Footer />
    </>
  );
}
