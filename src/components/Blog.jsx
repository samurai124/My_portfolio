import React from 'react';
import Reveal from './Reveal';

const DEFAULT_BLOGS = {
  en: [
    {
      id: 'blog-architecture',
      category: 'Architecture',
      date: '2026',
      readTime: '4 min read',
      visual: 'architecture',
      title: 'Designing Modular Monoliths Before Microservices',
      summary:
        'Why clear domain boundaries, clean layers, and explicit contracts often outperform premature distribution in growing web products.',
      content:
        'Most web applications fail not because they could not scale horizontally, but because their internal boundaries blurred over time.\n\nStarting with a modular monolith lets a team move fast while keeping strict separation between domains: authentication, core business logic, persistence, and integration layers. Each module communicates through explicit service interfaces rather than leaking database tables across the codebase.\n\nWhen real traffic or team growth eventually demands independent scaling, well-bounded modules can be extracted into separate services with minimal friction—giving you the clarity of microservices without paying the operational tax on day one.'
    },
    {
      id: 'blog-productivity',
      category: 'Productivity',
      date: '2026',
      readTime: '3 min read',
      visual: 'productivity',
      title: 'The Compounding Value of Developer Ergonomics',
      summary:
        'Reproducible Docker environments, fast feedback loops, and predictable CI checks remove daily friction so focus stays on product quality.',
      content:
        'Great engineering velocity rarely comes from typing faster—it comes from removing subtle friction that interrupts flow dozens of times a week.\n\nA single command to boot the full stack with Docker Compose, consistent formatting, automated tests on every pull request, and clear API error messages save hours across every sprint.\n\nInvest early in onboarding scripts, health checks, and observability. Small ergonomic improvements compound quietly and turn maintenance into calm, predictable delivery.'
    },
    {
      id: 'blog-web',
      category: 'Web Evolution',
      date: '2026',
      readTime: '5 min read',
      visual: 'web',
      title: 'Where Modern Full-Stack Web Apps Are Heading',
      summary:
        'Tighter frontend-backend synergy, resilient API contracts, lean UI patterns, and simpler tooling are redefining how teams ship software.',
      content:
        'After years of increasingly complex JavaScript toolchains, the web ecosystem is swinging back toward clarity, speed, and fundamentals.\n\nModern teams prioritize lean client bundles, native browser capabilities, predictable REST and type-safe contracts, and strong security defaults like stateless tokens and row-level database policies.\n\nThe best full-stack products today pair calm, responsive interfaces with rock-solid backend reliability—proving that simplicity and technical depth belong together.'
    }
  ],
  fr: [
    {
      id: 'blog-architecture',
      category: 'Architecture',
      date: '2026',
      readTime: '4 min de lecture',
      visual: 'architecture',
      title: 'Penser Monolithe Modulaire Avant les Microservices',
      summary:
        'Pourquoi des frontières métier claires, des couches propres et des contrats explicites surpassent souvent une distribution prématurée.',
      content:
        'La plupart des applications web ralentissent non pas par manque de scalabilité horizontale, mais parce que leurs frontières internes deviennent floues avec le temps.\n\nDémarrer avec un monolithe modulaire permet d’avancer vite tout en gardant une séparation stricte entre les domaines : authentification, logique métier, persistance et intégrations. Chaque module expose des interfaces claires au lieu de coupler directement ses tables en base de données.\n\nLe jour où la charge ou la taille de l’équipe impose une extraction, ces modules propres peuvent devenir des services indépendants sans réécriture brutale—offrant la rigueur des microservices sans leur coût opérationnel dès le premier jour.'
    },
    {
      id: 'blog-productivity',
      category: 'Productivité',
      date: '2026',
      readTime: '3 min de lecture',
      visual: 'productivity',
      title: 'L’Effet Cumulé de l’Ergonomie Développeur',
      summary:
        'Des environnements Docker reproductibles, des boucles de retour rapides et une CI fiable éliminent la friction au quotidien.',
      content:
        'La vraie vélocité technique ne consiste pas à coder plus vite, mais à supprimer toutes les micro-frictions qui cassent la concentration chaque jour.\n\nUne seule commande pour lancer la stack avec Docker Compose, des migrations propres, des vérifications automatisées sur chaque commit et des logs lisibles font gagner des heures à chaque itération.\n\nInvestir tôt dans l’outillage, l’observabilité et la reproductibilité crée un effet cumulé : la maintenance devient sereine et la livraison reste prévisible.'
    },
    {
      id: 'blog-web',
      category: 'Évolution du Web',
      date: '2026',
      readTime: '5 min de lecture',
      visual: 'web',
      title: 'Vers Où Évolue le Développement Web Full-Stack',
      summary:
        'Une synergie plus fluide entre frontend et backend, des APIs robustes et un outillage plus sobre redéfinissent la création d’applications.',
      content:
        'Après des années d’empilement d’outils complexes, l’écosystème web revient vers plus de clarté, de performance native et de fondamentaux solides.\n\nLes équipes privilégient des bundles légers, des contrats d’API clairs, une sécurité pensée dès la conception (JWT, RBAC, politiques RLS) et des déploiements conteneurisés simples à opérer.\n\nLes meilleurs produits full-stack associent aujourd’hui des interfaces sobres et fluides à un backend rigoureux—prouvant que simplicité et profondeur technique vont de pair.'
    }
  ]
};

function BlogCoverGraphic({ visual, darkCard }) {
  const strokeClass = darkCard ? 'text-on-primary' : 'text-primary';

  if (visual === 'architecture') {
    return (
      <div className={`w-full h-full flex items-center justify-center relative overflow-hidden ${darkCard ? 'bg-on-primary/5' : 'bg-[#0d0d10]'}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.14),transparent_65%)]" />
        <svg viewBox="0 0 280 160" className="w-56 h-32 text-white/85 group-hover:scale-105 transition-transform duration-700 ease-out" fill="none" stroke="currentColor">
          <rect x="46" y="24" width="188" height="28" rx="14" strokeWidth="1.25" strokeOpacity="0.85" />
          <rect x="64" y="66" width="152" height="28" rx="14" strokeWidth="1.25" strokeOpacity="0.6" />
          <rect x="84" y="108" width="112" height="28" rx="14" strokeWidth="1.25" strokeOpacity="0.4" />
          <line x1="140" y1="52" x2="140" y2="66" strokeWidth="1.2" strokeDasharray="3 3" strokeOpacity="0.6" />
          <line x1="140" y1="94" x2="140" y2="108" strokeWidth="1.2" strokeDasharray="3 3" strokeOpacity="0.5" />
          <circle cx="70" cy="38" r="3" fill="currentColor" />
          <circle cx="88" cy="80" r="3" fill="currentColor" opacity="0.75" />
          <circle cx="108" cy="122" r="3" fill="currentColor" opacity="0.55" />
        </svg>
      </div>
    );
  }

  if (visual === 'productivity') {
    return (
      <div className="w-full h-full flex items-center justify-center relative overflow-hidden bg-on-primary/8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.16),transparent_65%)]" />
        <svg viewBox="0 0 280 160" className={`w-56 h-32 ${strokeClass} opacity-85 group-hover:scale-105 transition-transform duration-700 ease-out`} fill="none" stroke="currentColor">
          <path d="M26 112 C70 112, 82 48, 126 48 C170 48, 184 96, 254 36" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M26 128 C82 128, 102 74, 152 74 C194 74, 210 106, 254 64" strokeWidth="1.1" strokeOpacity="0.4" strokeLinecap="round" />
          <circle cx="126" cy="48" r="4" fill="currentColor" />
          <circle cx="254" cy="36" r="4" fill="currentColor" />
          <line x1="26" y1="138" x2="254" y2="138" strokeWidth="1" strokeOpacity="0.2" />
          <line x1="126" y1="48" x2="126" y2="138" strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.3" />
        </svg>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex items-center justify-center relative overflow-hidden bg-[#0d0d10]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.14),transparent_65%)]" />
      <svg viewBox="0 0 280 160" className="w-56 h-32 text-white/85 group-hover:scale-105 transition-transform duration-700 ease-out" fill="none" stroke="currentColor">
        <ellipse cx="140" cy="80" rx="88" ry="30" strokeWidth="1.2" strokeOpacity="0.7" />
        <ellipse cx="140" cy="80" rx="88" ry="30" strokeWidth="1.2" strokeOpacity="0.45" transform="rotate(28 140 80)" />
        <ellipse cx="140" cy="80" rx="88" ry="30" strokeWidth="1.2" strokeOpacity="0.45" transform="rotate(-28 140 80)" />
        <circle cx="140" cy="80" r="6" fill="currentColor" />
        <circle cx="222" cy="80" r="3" fill="currentColor" opacity="0.75" />
        <circle cx="62" cy="80" r="3" fill="currentColor" opacity="0.55" />
      </svg>
    </div>
  );
}

function Blog({ blogs = [], setSelectedBlog, copy }) {
  const isFrench = copy?.blog?.kicker === '[ Articles ]' || copy?.nav?.blog === 'Articles';
  const displayBlogs =
    blogs && blogs.length > 0
      ? blogs
      : isFrench
        ? DEFAULT_BLOGS.fr
        : DEFAULT_BLOGS.en;

  return (
    <section className="px-4 md:px-margin-edge py-14 md:py-24" id="blog">
      <Reveal variant="up" className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
        <div>
          <span className="type-kicker block mb-2">{copy.blog.kicker}</span>
          <h2 className="type-section-title">{copy.blog.title}</h2>
        </div>
        <p className="type-section-lead max-w-md">
          {copy.blog.description}
        </p>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {displayBlogs.map((blog, idx) => {
          const isDarkFeature = idx % 3 === 1;

          return (
            <Reveal key={blog.id || idx} variant="scale" delay={idx * 110} className="flex">
              <article 
                onClick={() => setSelectedBlog(blog)}
                className={`w-full group cursor-pointer rounded-[28px] overflow-hidden transition-all duration-500 hover:-translate-y-1.5 flex flex-col ${
                  isDarkFeature
                    ? 'bg-primary text-on-primary shadow-[0_18px_46px_rgba(0,0,0,0.18)] dark:shadow-[0_18px_46px_rgba(255,255,255,0.07)]'
                    : 'bg-surface-container-low border border-outline-variant/70 shadow-[0_2px_16px_rgba(0,0,0,0.02)] hover:shadow-[0_14px_36px_rgba(0,0,0,0.08)]'
                }`}
              >
                <div className="aspect-[16/10] overflow-hidden">
                  {blog.image ? (
                    <img 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                      alt={blog.title} 
                      src={blog.image}
                    />
                  ) : (
                    <BlogCoverGraphic visual={blog.visual} darkCard={isDarkFeature} />
                  )}
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className={`flex flex-wrap gap-2 items-center text-xs mb-3 ${isDarkFeature ? 'text-on-primary/70' : 'type-meta'}`}>
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                        isDarkFeature
                          ? 'bg-on-primary/15 text-on-primary border border-on-primary/20'
                          : 'bg-background border border-outline-variant/80 text-primary'
                      }`}>
                        {blog.category}
                      </span>
                      <span>{blog.date}</span>
                      <span>•</span>
                      <span>{blog.readTime}</span>
                    </div>
                    <h3 className={`type-card-title mb-2.5 transition-opacity group-hover:opacity-80 ${isDarkFeature ? 'text-on-primary' : 'text-primary'}`}>
                      {blog.title}
                    </h3>
                    <p className={`leading-relaxed line-clamp-3 text-sm ${isDarkFeature ? 'text-on-primary/75' : 'text-on-surface-variant'}`}>
                      {blog.summary}
                    </p>
                  </div>

                  <div className={`mt-5 pt-4 border-t flex items-center justify-between text-xs font-medium ${
                    isDarkFeature
                      ? 'border-on-primary/15 text-on-primary/90'
                      : 'border-outline-variant/60 text-primary'
                  }`}>
                    <span>{isFrench ? "Lire l'article" : 'Read article'}</span>
                    <span className="material-symbols-outlined text-base group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300">
                      arrow_outward
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export default Blog;
