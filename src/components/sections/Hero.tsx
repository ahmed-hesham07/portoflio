import Image from 'next/image';
import { Download } from 'lucide-react';
import { personalInfo } from '@/lib/content';

export default function Hero() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative flex flex-col lg:min-h-[clamp(600px,calc(100svh-168px),780px)] lg:justify-center"
    >
      <div className="shell relative py-10 md:py-14">
        <div className="lg:w-[46%] lg:pr-10">
          <h1 className="type-wide text-[clamp(3.25rem,8.2vw,7.25rem)] leading-[0.92]">
            Ahmed
            <br />
            Seddik
          </h1>
          <p className="mt-7 max-w-[24ch] text-[clamp(1.4rem,2.1vw,1.8rem)] font-semibold leading-[1.25]">
            {personalInfo.statement}
          </p>
          <p className="text-graphite mt-5 max-w-[48ch]">
            {personalInfo.intro} {personalInfo.availability}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={personalInfo.cv}
              download={personalInfo.cvFileName}
              className="btn btn-solid"
            >
              <Download size={18} aria-hidden="true" />
              Download CV
            </a>
            <a href="#projects" className="btn btn-line">
              See projects
            </a>
          </div>
        </div>
      </div>

      <div
        data-plate
        className="relative flex h-[430px] items-end justify-center overflow-hidden sm:h-[520px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[52%]"
      >
        <Image
          src={personalInfo.portrait}
          alt="Ahmed Seddik, wearing glasses, a white shirt, a dark tie and a black zip-neck jumper"
          width={452}
          height={451}
          priority
          className="h-[82%] w-auto max-w-none lg:h-[80%]"
        />
      </div>
    </section>
  );
}
