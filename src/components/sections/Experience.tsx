import Timeline from '@/components/sections/Timeline';
import { achievements, education, experience } from '@/lib/content';

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="bg-panel py-24 md:py-32"
    >
      <div className="shell">
        <h2
          id="experience-title"
          className="type-wide text-[clamp(2rem,4.4vw,3.5rem)]"
        >
          Experience
        </h2>

        <Timeline />

        <div className="mt-20 flex flex-col gap-14 md:mt-28">
          {experience.map(item => (
            <article
              key={`${item.company}-${item.period}`}
              className="grid gap-x-14 gap-y-4 lg:grid-cols-[1fr_1.6fr]"
            >
              <div>
                <h3 className="text-2xl font-bold leading-tight">
                  {item.role}
                </h3>
                <p className="mt-2">{item.company}</p>
                <p className="text-graphite">
                  {item.type}, {item.period}
                </p>
              </div>
              <ul className="marker:text-graphite flex max-w-[68ch] list-disc flex-col gap-3 pl-5">
                {item.bullets.map(bullet => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}

          <article className="grid gap-x-14 gap-y-4 lg:grid-cols-[1fr_1.6fr]">
            <div>
              <h3 className="text-2xl font-bold leading-tight">
                {education.degree}
              </h3>
              <p className="mt-2 max-w-[36ch]">{education.school}</p>
              <p className="text-graphite">{education.period}</p>
            </div>
            <div>
              <h4 className="font-semibold">Awards and certifications</h4>
              <ul className="mt-3 flex flex-col gap-2">
                {achievements.map(item => (
                  <li
                    key={item.title}
                    className="grid grid-cols-[3.5rem_1fr] items-baseline"
                  >
                    <span className="type-figure text-lg">{item.year}</span>
                    <span>{item.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
