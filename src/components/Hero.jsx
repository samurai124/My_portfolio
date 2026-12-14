import React from 'react';
import heroBg from '../assets/hero-bg.webp';

function Hero({ copy, onOpenContact, onOpenCv }) {
  const isFrench = copy?.nav?.skills === 'Compétences' || copy?.projects?.filters?.all === 'Tous';

  return (
    <section
      className="relative w-full overflow-hidden flex flex-col justify-between min-h-[calc(100vh-4rem)] md:min-h-[calc(100vh-5rem)] pt-10 md:pt-14 pb-10 md:pb-14"
      id="home"
    >
      {/* Full-bleed orbital background across the entire hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
      >
        <img
          src={heroBg}
          alt=""
          decoding="async"
          fetchPriority="high"
          className="animate-orbit-drift w-full h-full object-cover object-[center_28%] grayscale invert opacity-80 contrast-[1.08] mix-blend-multiply dark:grayscale-0 dark:invert-0 dark:opacity-95 dark:contrast-[1.05] dark:mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/25 via-transparent to-background" />
      </div>

      {/* Centerpiece Stage: Monumental Name */}
      <div className="relative z-10 flex-1 w-full flex items-center justify-center py-12 md:py-16 px-4">
        <div className="relative text-center animate-hero-reveal" style={{ animationDelay: '60ms' }}>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-10 -inset-y-6 rounded-full bg-background/50 blur-2xl"
          />
          <h1 className="relative font-display-xl text-center text-[clamp(2.85rem,7.4vw,5.75rem)] leading-[0.98] text-primary font-semibold tracking-[-0.045em]">
            Hamza Zaidi
          </h1>
        </div>
      </div>

      {/* Bottom Editorial Split */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-margin-edge pt-4 md:pt-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-10 items-end border-t border-outline-variant/60 pt-6 md:pt-7">
          {/* Left: Live availability dot + crisp role headline */}
          <div className="md:col-span-6 lg:col-span-6 animate-hero-reveal" style={{ animationDelay: '180ms' }}>
            <div className="inline-flex items-center gap-2 mb-3.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-xs font-medium text-on-surface-variant tracking-[-0.01em]">
                {copy.hero.availability} · {copy.hero.location}
              </span>
            </div>

            <h2 className="font-headline-lg text-2xl sm:text-[1.75rem] md:text-[2.05rem] leading-[1.15] tracking-[-0.03em] font-semibold text-primary">
              {copy.hero.roleLine1}
              <span className="block text-on-surface-variant font-medium mt-1 text-lg sm:text-xl md:text-[1.35rem] tracking-[-0.02em]">
                {copy.hero.roleLine2}
              </span>
            </h2>
          </div>

          {/* Right: Concise bio + primary & secondary pill CTAs */}
          <div className="md:col-span-6 lg:col-start-8 lg:col-span-5 animate-hero-reveal" style={{ animationDelay: '300ms' }}>
            <p className="text-sm sm:text-[14.5px] leading-[1.65] text-on-surface-variant mb-5 max-w-md">
              {copy.hero.headline}
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onOpenContact}
                className="group h-10 px-5 inline-flex items-center gap-2 rounded-full bg-primary text-on-primary text-xs sm:text-[13px] font-medium hover:opacity-90 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 cursor-pointer shadow-[0_8px_24px_rgba(0,0,0,0.2)] dark:shadow-[0_8px_24px_rgba(255,255,255,0.12)]"
              >
                <span>{isFrench ? 'Me Contacter' : 'Contact Me'}</span>
                <span className="material-symbols-outlined text-[15px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">arrow_outward</span>
              </button>

              <a
                href="#projects"
                className="group h-10 px-5 inline-flex items-center gap-1.5 rounded-full bg-surface-container-low border border-outline-variant/80 text-primary text-xs sm:text-[13px] font-medium hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-300"
              >
                <span>{copy.projects?.title || (isFrench ? 'Projets' : 'Selected Works')}</span>
                <span className="material-symbols-outlined text-[15px] transition-transform duration-300 group-hover:translate-y-0.5">south</span>
              </a>

              <button
                type="button"
                onClick={onOpenCv}
                className="h-10 px-4 inline-flex items-center gap-1.5 rounded-full text-on-surface-variant hover:text-primary hover:bg-surface-container-low text-xs sm:text-[13px] font-medium transition-all duration-300 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[15px]">description</span>
                <span>{copy.nav.cv}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
