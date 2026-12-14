import React, { useEffect } from 'react';

function splitProjectTitle(project) {
  const raw = (project?.title || '').trim();
  const parts = raw.split(/\s[–—-]\s/);
  if (parts.length >= 2) {
    return {
      name: parts[0].trim(),
      subtitle: parts.slice(1).join(' – ').trim()
    };
  }
  return {
    name: raw,
    subtitle: project?.category || ''
  };
}

function sanitizeExternalUrl(url) {
  if (!url || typeof url !== 'string') return null;
  let cleaned = url.trim();
  // Fix accidental duplicated protocol prefixes like "https://github.comhttps://github.com/..."
  const lastHttp = cleaned.lastIndexOf('http://');
  const lastHttps = cleaned.lastIndexOf('https://');
  const cut = Math.max(lastHttp, lastHttps);
  if (cut > 0) {
    cleaned = cleaned.slice(cut);
  }
  return cleaned;
}

function ProjectDetailModal({ selectedProject, setSelectedProject, copy = {}, onDiscussProject }) {
  // Close modal on Escape key and lock body scroll while modal is active
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject, setSelectedProject]);

  if (!selectedProject) return null;

  const isFrench =
    copy.nav?.projects === 'Projets' ||
    copy.projects?.filters?.all === 'Tous' ||
    (typeof window !== 'undefined' && localStorage.getItem('language') === 'fr');

  const { name, subtitle } = splitProjectTitle(selectedProject);
  const role = selectedProject.details?.role || selectedProject.category || 'Full-Stack Developer';
  const client = selectedProject.details?.client || (isFrench ? 'Projet Production' : 'Production Project');
  const timeline = selectedProject.details?.timeline || '2025';
  const challenge = selectedProject.details?.challenge;
  const solution = selectedProject.details?.solution;
  const metrics = Array.isArray(selectedProject.metrics) ? selectedProject.metrics.filter(Boolean) : [];
  const tags = Array.isArray(selectedProject.tags) ? selectedProject.tags.filter(Boolean) : [];
  const githubUrl = sanitizeExternalUrl(selectedProject.githubUrl || selectedProject.github_url);
  const liveUrl = sanitizeExternalUrl(selectedProject.liveUrl || selectedProject.live_url);
  const status = selectedProject.status || (isFrench ? 'Production' : 'Production');

  const displayDomain = liveUrl
    ? liveUrl.replace(/^https?:\/\//, '').replace(/\/.*$/, '')
    : null;

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-md overflow-y-auto"
      onClick={() => setSelectedProject(null)}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="animate-modal-in relative w-full max-w-4xl max-h-[92vh] bg-background border border-outline-variant/80 rounded-[28px] sm:rounded-[32px] shadow-[0_30px_90px_rgba(0,0,0,0.45)] flex flex-col overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Scrollable Case Study Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Cinematic Hero Banner */}
          <div className="relative w-full h-56 sm:h-72 md:h-80 bg-[#0b0b0d] overflow-hidden">
            {selectedProject.image ? (
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#141418] to-[#09090b]" />
            )}

            {/* Smooth editorial vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0d] via-[#0b0b0d]/40 to-black/25" />

            {/* Top Floating Bar: Category + Status + Close */}
            <div className="absolute top-4 sm:top-5 inset-x-4 sm:inset-x-6 flex items-center justify-between gap-3 z-20">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-3 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/20 text-white text-[11px] font-medium">
                  {selectedProject.category || 'Full-Stack'}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/20 text-white/90 text-[11px] font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{status}</span>
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="w-9 h-9 rounded-full bg-black/45 hover:bg-white text-white hover:text-black backdrop-blur-md border border-white/20 flex items-center justify-center transition-all cursor-pointer shrink-0"
                aria-label={isFrench ? 'Fermer les détails' : 'Close details'}
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            {/* Bottom Hero Title */}
            <div className="absolute bottom-5 sm:bottom-7 inset-x-5 sm:inset-x-8 z-20">
              <h2
                id="project-modal-title"
                className="font-display-xl text-2xl sm:text-3xl md:text-[2.25rem] font-semibold text-white tracking-[-0.035em] leading-[1.08]"
              >
                {name}
              </h2>
              {subtitle && (
                <p className="text-sm sm:text-base text-white/75 font-normal mt-1.5 max-w-2xl">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          {/* Case Study Body */}
          <div className="p-5 sm:p-8 space-y-6">
            {/* 4-Pill Metadata Bento Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-2xl bg-surface-container-low border border-outline-variant/70 px-4 py-3">
                <p className="text-[11px] font-medium text-on-surface-variant mb-0.5">
                  {isFrench ? 'Rôle' : 'Role'}
                </p>
                <p className="text-xs sm:text-[13px] font-semibold text-primary truncate" title={role}>
                  {role}
                </p>
              </div>
              <div className="rounded-2xl bg-surface-container-low border border-outline-variant/70 px-4 py-3">
                <p className="text-[11px] font-medium text-on-surface-variant mb-0.5">
                  {isFrench ? 'Contexte' : 'Context'}
                </p>
                <p className="text-xs sm:text-[13px] font-semibold text-primary truncate" title={client}>
                  {client}
                </p>
              </div>
              <div className="rounded-2xl bg-surface-container-low border border-outline-variant/70 px-4 py-3">
                <p className="text-[11px] font-medium text-on-surface-variant mb-0.5">
                  {isFrench ? 'Année' : 'Timeline'}
                </p>
                <p className="text-xs sm:text-[13px] font-semibold text-primary tabular-nums">
                  {timeline}
                </p>
              </div>
              <div className="rounded-2xl bg-surface-container-low border border-outline-variant/70 px-4 py-3">
                <p className="text-[11px] font-medium text-on-surface-variant mb-0.5">
                  {isFrench ? 'Stack' : 'Stack'}
                </p>
                <p className="text-xs sm:text-[13px] font-semibold text-primary tabular-nums">
                  {tags.length} {isFrench ? 'technologies' : 'technologies'}
                </p>
              </div>
            </div>

            {/* Two-Column Editorial Bento Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Narrative Column */}
              <div className="lg:col-span-7 xl:col-span-8 space-y-5">
                {/* Overview */}
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-on-surface-variant mb-2">
                    {isFrench ? 'Aperçu du Projet' : 'Project Overview'}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-on-surface leading-[1.7] whitespace-pre-line">
                    {selectedProject.description ||
                      (isFrench
                        ? 'Une application web full-stack complète combinant interface React moderne, API REST sécurisée et base de données structurée.'
                        : 'A complete full-stack web application designed with modern React interfaces, secure REST APIs, and structured database storage.')}
                  </p>
                </div>

                {/* The Challenge */}
                {challenge && (
                  <div className="rounded-2xl bg-surface-container-low border border-outline-variant/70 p-5 sm:p-6">
                    <div className="flex items-center gap-2 mb-2.5">
                      <span className="w-7 h-7 rounded-full bg-background border border-outline-variant/80 flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined text-[16px]">flag</span>
                      </span>
                      <h3 className="font-headline-lg text-sm sm:text-base font-semibold text-primary tracking-[-0.015em]">
                        {isFrench ? 'Le Défi Technique' : 'The Challenge'}
                      </h3>
                    </div>
                    <p className="text-sm text-on-surface-variant leading-[1.7] whitespace-pre-line">
                      {challenge}
                    </p>
                  </div>
                )}

                {/* Architecture & Solution */}
                {solution && (
                  <div className="rounded-2xl bg-surface-container-low border border-outline-variant/70 p-5 sm:p-6">
                    <div className="flex items-center gap-2 mb-2.5">
                      <span className="w-7 h-7 rounded-full bg-background border border-outline-variant/80 flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined text-[16px]">architecture</span>
                      </span>
                      <h3 className="font-headline-lg text-sm sm:text-base font-semibold text-primary tracking-[-0.015em]">
                        {isFrench ? 'Architecture & Solution' : 'Architecture & Solution'}
                      </h3>
                    </div>
                    <p className="text-sm text-on-surface-variant leading-[1.7] whitespace-pre-line">
                      {solution}
                    </p>
                  </div>
                )}
              </div>

              {/* Right Highlights & Stack Sidebar */}
              <div className="lg:col-span-5 xl:col-span-4 space-y-5">
                {/* Key Highlights / Deliverables (Dark Feature Bento Card) */}
                {metrics.length > 0 && (
                  <div className="rounded-[24px] bg-primary text-on-primary p-5 sm:p-6 shadow-[0_14px_36px_rgba(0,0,0,0.16)] dark:shadow-[0_14px_36px_rgba(255,255,255,0.06)]">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-headline-lg text-sm sm:text-base font-semibold tracking-[-0.015em]">
                        {isFrench ? 'Points Clés' : 'Key Deliverables'}
                      </h3>
                      <span className="text-[11px] opacity-60 tabular-nums">
                        {metrics.length}
                      </span>
                    </div>
                    <ul className="space-y-2.5">
                      {metrics.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-[13px] leading-snug">
                          <span className="w-4.5 h-4.5 rounded-full bg-on-primary/15 flex items-center justify-center shrink-0 mt-0.5">
                            <span className="material-symbols-outlined text-[12px]">check</span>
                          </span>
                          <span className="opacity-90">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Technology Stack */}
                {tags.length > 0 && (
                  <div className="rounded-[24px] bg-surface-container-low border border-outline-variant/70 p-5">
                    <h3 className="font-headline-lg text-sm font-semibold text-primary tracking-[-0.015em] mb-3">
                      {isFrench ? 'Technologies Utilisées' : 'Technologies Used'}
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full text-xs font-medium bg-background border border-outline-variant/80 text-primary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Optional Live Domain Preview */}
                {liveUrl && displayDomain && (
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-2xl bg-surface-container-low border border-outline-variant/70 px-4 py-3 text-xs font-medium text-primary hover:border-primary/40 transition-colors"
                  >
                    <span className="inline-flex items-center gap-2 truncate">
                      <span className="material-symbols-outlined text-base text-on-surface-variant">language</span>
                      <span className="truncate">{displayDomain}</span>
                    </span>
                    <span className="material-symbols-outlined text-base shrink-0">arrow_outward</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Footer Actions */}
        <div className="border-t border-outline-variant/70 bg-background/90 backdrop-blur-md px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2">
            {onDiscussProject && (
              <button
                type="button"
                onClick={() => onDiscussProject(selectedProject)}
                className="h-10 px-4 inline-flex items-center gap-1.5 rounded-full text-xs font-medium text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-all cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">chat_bubble_outline</span>
                <span>{isFrench ? 'Discuter d’un projet similaire' : 'Discuss a similar project'}</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5 ml-auto">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`h-10 px-5 inline-flex items-center gap-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  liveUrl
                    ? 'bg-surface-container-low border border-outline-variant/80 text-primary hover:border-primary/40'
                    : 'bg-primary text-on-primary shadow-[0_8px_22px_rgba(0,0,0,0.18)] hover:opacity-90 active:scale-95'
                }`}
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                <span>{isFrench ? 'Voir le code' : 'View Source'}</span>
                <span className="material-symbols-outlined text-[15px]">arrow_outward</span>
              </a>
            )}

            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-5 inline-flex items-center gap-1.5 rounded-full bg-primary text-on-primary text-xs font-medium hover:opacity-90 active:scale-95 transition-all shadow-[0_8px_22px_rgba(0,0,0,0.18)] cursor-pointer"
              >
                <span>{isFrench ? 'Visiter le site' : 'Live Demo'}</span>
                <span className="material-symbols-outlined text-[15px]">arrow_outward</span>
              </a>
            )}

            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="h-10 px-5 rounded-full bg-surface-container-low border border-outline-variant/80 text-xs font-medium text-primary hover:border-primary/40 transition-all cursor-pointer"
            >
              {isFrench ? 'Fermer' : 'Close'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectDetailModal;
