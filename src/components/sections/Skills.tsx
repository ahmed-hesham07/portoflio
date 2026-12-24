import { skillGroups } from '@/lib/content';

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="shell grid gap-12 py-24 md:py-32 lg:grid-cols-[1fr_1.6fr] lg:gap-14"
    >
      <h2
        id="skills-title"
        className="type-wide text-[clamp(2rem,4.4vw,3.5rem)]"
      >
        Skills
      </h2>
      <dl className="flex flex-col gap-9">
        {skillGroups.map(group => (
          <div key={group.category}>
            <dt className="text-graphite">{group.category}</dt>
            <dd className="mt-1 max-w-[52ch] text-xl font-medium leading-normal first-letter:uppercase">
              {group.skills.join(', ')}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
