import React from 'react';
import Reveal from './Reveal';

function splitProjectTitle(project) {
  const raw = (project.title || '').trim();
  const match = raw.split(/\s[–—-]\s/);
  if (match.length >= 2) {
    return {
      name: match[0].trim(),
      subtitle: match.slice(1).join(' – ').trim()
    };
  }
  const fallbackSub =
    project.tags && project.tags.length > 0
      ? project.tags.slice(0, 3).join(' · ')
      : project.category || 'Full-Stack';
  return { name: raw, subtitle: fallbackSub };
}

function getShortTagline(project) {
  if (project.description) {
    const firstSentence = project.description.split(/(?<=[.!?])\s+/)[0];
    return firstSentence || project.description;
  }
  return project.tags?.slice(0, 4).join(' · ') || project.category || '';
}

function TallDarkCard({ project, onSelect, exploreLabel }) {
  const { name, subtitle } = splitProjectTitle(project);
  const topLine = project.tags?.length
    ? `${project.category} · ${project.tags.slice(0, 3).join(' · ')}`
    : project.category;

  return (
    <article
      onClick={() => onSelect(project)}
      className="group cursor-pointer md:row-span-2 relative rounded-[26px] md:rounded-[28px] overflow-hidden bg-[#0b0b0d] border border-black/10 dark:border-white/10 min-h-[470px] md:min-h-[560px] flex flex-col justify-between shadow-[0_14px_40px_rgba(0,0,0,0.14)] hover:shadow-[0_22px_56px_rgba(0,0,0,0.24)] transition-all duration-500 hover:-translate-y-0.5"
    >
      {/* Atmospheric bottom visual emerging from black */}
      {project.image && (
        <div className="absolute inset-x-0 bottom-0 h-[56%] overflow-hidden pointer-events-none">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-center opacity-90 group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0b0b0d] via-[#0b0b0d]/55 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0b0b0d]/70 to-transparent" />
        </div>
      )}

      {/* Top centered tagline */}
      <div className="relative z-10 pt-8 px-7 text-center">
        <p className="text-xs sm:text-[13px] font-medium text-white/75 tracking-[-0.01em] truncate">
          {topLine}
        </p>
      </div>

      {/* Middle centered headline & subtitle */}
      <div className="relative z-10 px-7 text-center my-auto pb-28 md:pb-36">
        <h3 className="font-headline-lg text-3xl sm:text-[2.25rem] font-semibold text-white tracking-[-0.035em] leading-[1.08]">
          {name}
        </h3>
        <p className="mt-2.5 text-xs sm:text-sm text-white/55 font-medium tracking-[-0.01em] max-w-sm mx-auto">
          {subtitle}
        </p>
      </div>

      {/* Subtle bottom-right hover cue */}
      <div className="relative z-10 px-7 pb-6 flex items-center justify-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/40 backdrop-blur-md px-4 py-1.5 text-xs font-medium text-white/90 opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <span>{exploreLabel}</span>
          <span className="material-symbols-outlined text-sm">arrow_outward</span>
        </span>
      </div>
    </article>
  );
}

function LightMinimalCard({ project, onSelect }) {
  const { name, subtitle } = splitProjectTitle(project);
  const tagline = getShortTagline(project);

  return (
    <article
      onClick={() => onSelect(project)}
      className="group cursor-pointer relative rounded-[26px] md:rounded-[28px] overflow-hidden bg-[#eaecef] dark:bg-[#19191e] border border-black/[0.05] dark:border-white/10 min-h-[250px] md:min-h-[270px] p-7 md:p-8 flex flex-col justify-between shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-0.5"
    >
      {/* Subtle hover visual wash */}
      {project.image && (
        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-15 dark:group-hover:opacity-20 transition-opacity duration-500">
          <img
            src={project.image}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover scale-105"
          />
        </div>
      )}

      {/* Top row: bold title + muted subtitle */}
      <div className="relative z-10 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-headline-lg text-2xl sm:text-[1.6rem] font-semibold text-neutral-900 dark:text-white tracking-[-0.03em] leading-tight">
            {name}
          </h3>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 font-medium mt-1">
            {subtitle}
          </p>
        </div>

        <span className="w-8 h-8 rounded-full border border-black/10 dark:border-white/15 bg-white/60 dark:bg-white/5 flex items-center justify-center text-neutral-600 dark:text-neutral-300 group-hover:bg-neutral-900 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black transition-all duration-300 shrink-0">
          <span className="material-symbols-outlined text-base">arrow_outward</span>
        </span>
      </div>

      {/* Bottom tagline */}
      <div className="relative z-10 pt-8">
        <p className="text-[13.5px] sm:text-sm font-medium text-neutral-700 dark:text-neutral-300 tracking-[-0.01em] leading-relaxed line-clamp-2 max-w-[92%]">
          {tagline}
        </p>
      </div>
    </article>
  );
}

function DarkGlassPillCard({ project, onSelect, exploreLabel }) {
  const { name, subtitle } = splitProjectTitle(project);

  return (
    <article
      onClick={() => onSelect(project)}
      className="group cursor-pointer relative rounded-[26px] md:rounded-[28px] overflow-hidden bg-[#0b0b0d] border border-black/10 dark:border-white/10 min-h-[250px] md:min-h-[270px] p-7 flex flex-col justify-between shadow-[0_14px_38px_rgba(0,0,0,0.14)] hover:shadow-[0_22px_50px_rgba(0,0,0,0.24)] transition-all duration-500 hover:-translate-y-0.5"
    >
      {/* Atmospheric visual glowing along the bottom half */}
      {project.image && (
        <div className="absolute inset-x-0 bottom-0 h-[62%] overflow-hidden pointer-events-none">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-center opacity-80 group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0b0b0d] via-[#0b0b0d]/65 to-transparent" />
        </div>
      )}

      {/* Subtle top label */}
      <div className="relative z-10 text-center">
        <h3 className="font-headline-lg text-base sm:text-lg font-semibold text-white/95 tracking-[-0.02em]">
          {name}
        </h3>
        <p className="text-xs text-white/50 font-medium mt-0.5 truncate max-w-xs mx-auto">
          {subtitle}
        </p>
      </div>

      {/* Centered frosted glass pill button */}
      <div className="relative z-10 flex items-center justify-center my-auto pt-2 pb-4">
        <span className="inline-flex items-center justify-center rounded-full border border-white/35 bg-black/45 backdrop-blur-md px-6 py-2.5 text-sm font-medium text-white tracking-[-0.01em] shadow-[0_8px_24px_rgba(0,0,0,0.45)] group-hover:bg-white group-hover:text-black group-hover:border-white transition-all duration-300">
          {exploreLabel}
        </span>
      </div>
    </article>
  );
}

function WideDarkBentoCard({ project, onSelect, exploreLabel }) {
  const { name, subtitle } = splitProjectTitle(project);
  const tagline = getShortTagline(project);

  return (
    <article
      onClick={() => onSelect(project)}
      className="group cursor-pointer md:col-span-2 relative rounded-[26px] md:rounded-[28px] overflow-hidden bg-[#0b0b0d] border border-black/10 dark:border-white/10 min-h-[250px] md:min-h-[270px] grid grid-cols-1 md:grid-cols-12 shadow-[0_14px_40px_rgba(0,0,0,0.14)] hover:shadow-[0_22px_52px_rgba(0,0,0,0.22)] transition-all duration-500 hover:-translate-y-0.5"
    >
      <div className="md:col-span-6 relative z-10 p-7 md:p-10 flex flex-col justify-between gap-6">
        <div>
          <p className="text-xs font-medium text-white/60 tracking-[-0.01em] mb-2">
            {project.category}
          </p>
          <h3 className="font-headline-lg text-2xl sm:text-3xl font-semibold text-white tracking-[-0.03em] leading-tight">
            {name}
          </h3>
          <p className="text-xs sm:text-sm text-white/55 font-medium mt-1.5">
            {subtitle}
          </p>
          <p className="text-sm text-white/70 leading-relaxed mt-3.5 line-clamp-2 max-w-lg">
            {tagline}
          </p>
        </div>

        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 backdrop-blur-md px-5 py-2 text-xs sm:text-sm font-medium text-white group-hover:bg-white group-hover:text-black group-hover:border-white transition-all duration-300">
            <span>{exploreLabel}</span>
            <span className="material-symbols-outlined text-sm">arrow_outward</span>
          </span>
        </div>
      </div>

      {project.image && (
        <div className="md:col-span-6 relative h-52 md:h-auto overflow-hidden pointer-events-none">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-center opacity-90 group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#0b0b0d] via-[#0b0b0d]/45 to-transparent" />
        </div>
      )}
    </article>
  );
}

function Projects({ projects, activeFilter, setActiveFilter, setSelectedProject, copy }) {
  const isFrench = copy?.projects?.filters?.all === 'Tous' || copy?.nav?.projects === 'Projets';
  const exploreLabel = isFrench ? 'Explorer' : 'Explore More';

  // Filter projects based on tag or category
  const filteredProjects = activeFilter === "All"
    ? projects
    : projects.filter(p => p.category === activeFilter || p.tags.includes(activeFilter));

  // Chunk projects into groups of 3 to form repeating asymmetric bento blocks
  const chunks = [];
  for (let i = 0; i < filteredProjects.length; i += 3) {
    chunks.push(filteredProjects.slice(i, i + 3));
  }

  return (
    <section className="px-4 md:px-margin-edge py-14 md:py-24" id="projects">
      <Reveal variant="up" className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
        <div>
          <span className="type-kicker block mb-2">{copy.projects.kicker}</span>
          <h2 className="type-section-title">{copy.projects.title}</h2>
          <p className="type-section-lead mt-2.5 max-w-xl">
            {copy.projects.description}
          </p>
        </div>
        
        {/* Tag Filters */}
        <div className="flex flex-wrap gap-2 pt-1">
          {[
            { value: "All", label: copy.projects.filters.all },
            { value: "Frontend", label: "Frontend" },
            { value: "Backend", label: "Backend" },
            { value: "DevOps", label: "DevOps" },
            { value: "React", label: "React" },
            { value: "Spring Boot", label: "Spring Boot" },
            { value: "Laravel", label: "Laravel" },
            { value: "Docker", label: "Docker" }
          ].map((tag) => (
            <button
              key={tag.value}
              onClick={() => setActiveFilter(tag.value)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 active:scale-95 cursor-pointer ${
                activeFilter === tag.value 
                  ? "bg-primary text-on-primary shadow-[0_4px_14px_rgba(0,0,0,0.14)]" 
                  : "bg-surface-container-low text-on-surface-variant hover:text-primary border border-outline-variant/80 hover:border-primary/40"
              }`}
            >
              {tag.label}
            </button>
          ))}
        </div>
      </Reveal>

      {filteredProjects.length > 0 ? (
        <Reveal variant="up" delay={100} className="space-y-5">
          {chunks.map((chunk, chunkIdx) => {
            if (chunk.length === 3) {
              const [first, second, third] = chunk;
              const isMirrored = chunkIdx % 2 === 1;

              return (
                <div
                  key={`${activeFilter}-${first.id || chunkIdx}`}
                  style={{ animationDelay: `${chunkIdx * 90}ms` }}
                  className="animate-card-enter grid grid-cols-1 md:grid-cols-2 gap-5"
                >
                  {isMirrored ? (
                    <>
                      <LightMinimalCard project={second} onSelect={setSelectedProject} />
                      <TallDarkCard project={first} onSelect={setSelectedProject} exploreLabel={exploreLabel} />
                      <DarkGlassPillCard project={third} onSelect={setSelectedProject} exploreLabel={exploreLabel} />
                    </>
                  ) : (
                    <>
                      <TallDarkCard project={first} onSelect={setSelectedProject} exploreLabel={exploreLabel} />
                      <LightMinimalCard project={second} onSelect={setSelectedProject} />
                      <DarkGlassPillCard project={third} onSelect={setSelectedProject} exploreLabel={exploreLabel} />
                    </>
                  )}
                </div>
              );
            }

            if (chunk.length === 2) {
              return (
                <div
                  key={`${activeFilter}-${chunk[0].id || chunkIdx}`}
                  style={{ animationDelay: `${chunkIdx * 90}ms` }}
                  className="animate-card-enter grid grid-cols-1 md:grid-cols-2 gap-5"
                >
                  <LightMinimalCard project={chunk[0]} onSelect={setSelectedProject} />
                  <DarkGlassPillCard project={chunk[1]} onSelect={setSelectedProject} exploreLabel={exploreLabel} />
                </div>
              );
            }

            return (
              <div
                key={`${activeFilter}-${chunk[0].id || chunkIdx}`}
                style={{ animationDelay: `${chunkIdx * 90}ms` }}
                className="animate-card-enter grid grid-cols-1 md:grid-cols-2 gap-5"
              >
                <WideDarkBentoCard
                  project={chunk[0]}
                  onSelect={setSelectedProject}
                  exploreLabel={exploreLabel}
                />
              </div>
            );
          })}
        </Reveal>
      ) : (
        <div className="animate-card-enter py-16 text-center rounded-[28px] bg-surface-container-low border border-dashed border-outline-variant/80">
          <span className="material-symbols-outlined text-3xl text-on-surface-variant mb-2">search_off</span>
          <p className="text-on-surface-variant text-sm">{copy.projects.empty}</p>
        </div>
      )}
    </section>
  );
}

export default Projects;
