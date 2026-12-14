import React from 'react';
import Reveal from './Reveal';

function About({ copy }) {
  return (
    <section className="px-4 md:px-margin-edge py-14 md:py-24" id="about">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <Reveal variant="up" delay={0} className="flex-1 flex">
            <div className="w-full rounded-[28px] bg-surface-container-low border border-outline-variant/70 p-7 md:p-8 shadow-[0_2px_16px_rgba(0,0,0,0.02)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] transition-all duration-500 flex-1">
              <span className="type-kicker block mb-2">{copy.about.kicker}</span>
              <h2 className="type-section-title mb-4">{copy.about.title}</h2>
              <p className="type-section-lead">
                {copy.about.intro}
              </p>
            </div>
          </Reveal>
          
          <Reveal variant="scale" delay={120}>
            <div className="rounded-[28px] bg-primary text-on-primary p-7 md:p-8 shadow-[0_14px_36px_rgba(0,0,0,0.14)] hover:-translate-y-0.5 transition-all duration-500 grid grid-cols-2 gap-6">
              <div>
                <h4 className="text-2xl md:text-3xl font-semibold tracking-[-0.03em]">React</h4>
                <p className="text-xs opacity-70 mt-1">Frontend</p>
              </div>
              <div>
                <h4 className="text-2xl md:text-3xl font-semibold tracking-[-0.03em]">API</h4>
                <p className="text-xs opacity-70 mt-1">{copy.about.stats.api}</p>
              </div>
              <div>
                <h4 className="text-2xl md:text-3xl font-semibold tracking-[-0.03em]">SQL</h4>
                <p className="text-xs opacity-70 mt-1">{copy.about.stats.databases}</p>
              </div>
              <div>
                <h4 className="text-2xl md:text-3xl font-semibold tracking-[-0.03em]">CI/CD</h4>
                <p className="text-xs opacity-70 mt-1">{copy.about.stats.deployment}</p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal variant="up" delay={160} className="lg:col-span-7 flex">
          <div className="w-full rounded-[28px] bg-surface-container-low border border-outline-variant/70 p-7 md:p-9 shadow-[0_2px_16px_rgba(0,0,0,0.02)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] transition-all duration-500 flex flex-col justify-between gap-8">
            <div className="prose type-body space-y-4 max-w-2xl">
              <p>
                {copy.about.body1}
              </p>
              <p>
                {copy.about.body2}
              </p>
            </div>

            <div className="pt-6 border-t border-outline-variant/70">
              <h3 className="type-kicker text-primary mb-5 font-semibold">{copy.about.focusTitle}</h3>
              <div className="space-y-3.5">
                {copy.about.focusItems.map((job, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-background border border-outline-variant/60 p-4 sm:p-5 shadow-[0_1px_8px_rgba(0,0,0,0.02)] hover:-translate-y-0.5 hover:border-primary/30 transition-all duration-300"
                  >
                    <div className="flex justify-between items-baseline gap-2 mb-1.5">
                      <h4 className="text-primary font-semibold text-sm sm:text-base tracking-[-0.015em]">
                        {job.role} <span className="text-on-surface-variant font-normal">· {job.company}</span>
                      </h4>
                      <span className="px-2.5 py-0.5 rounded-full bg-surface-container-low border border-outline-variant/70 text-[11px] font-medium text-on-surface-variant shrink-0">
                        {job.period}
                      </span>
                    </div>
                    <p className="text-on-surface-variant text-sm leading-relaxed">{job.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default About;
