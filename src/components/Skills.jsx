import React from 'react';
import Reveal from './Reveal';

const DEFAULT_SKILLS = [
  // Frontend
  { id: 'sk-1', name: 'React.js', category: 'Frontend', level: 95, icon: 'code', featured: true },
  { id: 'sk-2', name: 'JavaScript (ES6+)', category: 'Frontend', level: 92, icon: 'javascript', featured: true },
  { id: 'sk-3', name: 'TypeScript', category: 'Frontend', level: 85, icon: 'code', featured: true },
  { id: 'sk-4', name: 'Tailwind CSS & Modern UI', category: 'Frontend', level: 90, icon: 'palette', featured: true },
  { id: 'sk-5', name: 'HTML5 & Responsive CSS', category: 'Frontend', level: 95, icon: 'web', featured: false },
  
  // Backend
  { id: 'sk-6', name: 'Java Spring Boot', category: 'Backend', level: 90, icon: 'terminal', featured: true },
  { id: 'sk-7', name: 'PHP & Laravel', category: 'Backend', level: 88, icon: 'data_object', featured: true },
  { id: 'sk-8', name: 'RESTful API & Security (JWT)', category: 'Backend', level: 92, icon: 'lock', featured: true },
  { id: 'sk-9', name: 'Microservices & MVC', category: 'Backend', level: 85, icon: 'hub', featured: false },

  // Database
  { id: 'sk-10', name: 'PostgreSQL', category: 'Database', level: 88, icon: 'database', featured: true },
  { id: 'sk-11', name: 'MySQL', category: 'Database', level: 90, icon: 'database', featured: true },
  { id: 'sk-12', name: 'Supabase & BaaS', category: 'Database', level: 86, icon: 'storage', featured: true },

  // DevOps & Cloud
  { id: 'sk-13', name: 'Docker & Containerization', category: 'DevOps & Cloud', level: 86, icon: 'deployed_code', featured: true },
  { id: 'sk-14', name: 'CI/CD Pipelines (GitHub Actions)', category: 'DevOps & Cloud', level: 82, icon: 'sync_alt', featured: true },
  { id: 'sk-15', name: 'Linux & Cloud Deployment', category: 'DevOps & Cloud', level: 80, icon: 'cloud_upload', featured: false },

  // Tools & Workflow
  { id: 'sk-16', name: 'Git & GitHub Workflow', category: 'Tools', level: 92, icon: 'fork_right', featured: true },
  { id: 'sk-17', name: 'Postman & API Testing', category: 'Tools', level: 90, icon: 'send_time_extension', featured: true },
  { id: 'sk-18', name: 'Agile / Scrum & Clean Code', category: 'Tools', level: 88, icon: 'check_circle', featured: false }
];

function Skills({ skills = [], copy = {} }) {
  const displaySkills = skills && skills.length > 0 ? skills : DEFAULT_SKILLS;
  const isFrench = copy.skills?.filters?.all === 'Tous' || copy.nav?.skills === 'Compétences';

  const byCategories = (cats) =>
    displaySkills.filter((s) =>
      cats.some((c) => (s.category || '').toLowerCase().includes(c.toLowerCase()))
    );

  const frontendSkills = byCategories(['frontend', 'ui', 'web']);
  const backendSkills = byCategories(['backend', 'database', 'api', 'data']);
  const devopsSkills = byCategories(['devops', 'cloud', 'tool', 'workflow']);

  const leftList = frontendSkills.length > 0 ? frontendSkills : DEFAULT_SKILLS.slice(0, 5);
  const centerList = backendSkills.length > 0 ? backendSkills : DEFAULT_SKILLS.slice(5, 11);
  const rightList = devopsSkills.length > 0 ? devopsSkills : DEFAULT_SKILLS.slice(11);

  return (
    <section
      className="px-4 md:px-margin-edge py-14 md:py-24 bg-background transition-colors duration-300"
      id="skills"
    >
      {/* Section Header */}
      <Reveal variant="up" className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
        <div>
          <span className="type-kicker block mb-2">
            {copy.skills?.kicker || '[ Technical Stack ]'}
          </span>
          <h2 className="type-section-title">
            {copy.skills?.title || 'Skills & Expertise'}
          </h2>
        </div>
        <p className="type-section-lead max-w-md">
          {copy.skills?.description ||
            'A comprehensive overview of programming languages, frameworks, databases, and deployment tools I use to build scalable web applications.'}
        </p>
      </Reveal>

      {/* 3-Card Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {/* Card 1: Light Card — Frontend & UI */}
        <Reveal variant="scale" delay={0} className="flex">
          <div className="w-full rounded-[28px] bg-surface-container-low border border-outline-variant/70 p-7 flex flex-col justify-between shadow-[0_2px_16px_rgba(0,0,0,0.02)] hover:shadow-[0_14px_36px_rgba(0,0,0,0.07)] hover:-translate-y-1 transition-all duration-500">
            <div>
              <div className="flex items-center gap-2 mb-5">
                <span className="font-headline-lg text-lg font-bold tracking-tight text-primary">UI.</span>
                <span className="material-symbols-outlined text-amber-500 text-lg">auto_awesome</span>
              </div>

              <h3 className="font-headline-lg text-xl font-semibold text-primary tracking-[-0.02em] mb-2">
                {isFrench ? 'Frontend & Interface' : 'Frontend & UI'}
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
                {isFrench
                  ? 'Interfaces réactives, composants réutilisables et expériences utilisateur fluides.'
                  : 'Responsive interfaces, reusable component systems, and smooth user experiences.'}
              </p>
            </div>

            {/* Inner crisp preview box */}
            <div className="rounded-2xl bg-background border border-outline-variant/70 p-4 shadow-[0_4px_16px_rgba(0,0,0,0.03)] space-y-2.5">
              {leftList.slice(0, 5).map((skill) => (
                <div
                  key={skill.id || skill.name}
                  className="flex items-center justify-between gap-3 text-sm"
                >
                  <span className="font-medium text-primary truncate">{skill.name}</span>
                  <span className="text-xs text-on-surface-variant tabular-nums shrink-0">
                    {skill.level || 90}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Card 2: Dark Elevated Feature Card — Backend & Databases */}
        <Reveal variant="scale" delay={110} className="flex">
          <div className="w-full rounded-[28px] bg-primary text-on-primary p-7 md:p-8 flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.22)] dark:shadow-[0_20px_50px_rgba(255,255,255,0.08)] lg:-translate-y-1 hover:lg:-translate-y-2 transition-all duration-500">
            <div>
              <span className="material-symbols-outlined text-3xl opacity-45 block mb-4">
                dns
              </span>

              <h3 className="font-headline-lg text-xl font-semibold tracking-[-0.02em] mb-3">
                {isFrench ? 'Backend & Bases de données' : 'Backend & Databases'}
              </h3>
              <p className="text-[15px] leading-[1.65] opacity-85 mb-6">
                {isFrench
                  ? 'APIs REST sécurisées, authentification JWT, gestion des rôles et modélisation relationnelle robuste.'
                  : 'Secure REST APIs, JWT authentication, role-based access, and reliable relational data modeling.'}
              </p>

              <div className="flex flex-wrap gap-2">
                {centerList.map((skill) => (
                  <span
                    key={skill.id || skill.name}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-on-primary/12 border border-on-primary/15 text-on-primary hover:bg-on-primary/20 transition-colors"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 pt-6 mt-8 border-t border-on-primary/15">
              <div className="w-9 h-9 rounded-full bg-on-primary/15 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-base">shield</span>
              </div>
              <div>
                <p className="text-sm font-semibold leading-tight">
                  {isFrench ? 'Architecture Multi-couches' : 'Multi-Layer Architecture'}
                </p>
                <p className="text-xs opacity-65 mt-0.5">
                  Spring Boot · Laravel · PostgreSQL
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Card 3: Light Card with Floating Stacked Pills — DevOps & Workflow */}
        <Reveal variant="scale" delay={220} className="flex">
          <div className="w-full rounded-[28px] bg-surface-container-low border border-outline-variant/70 p-7 flex flex-col justify-between shadow-[0_2px_16px_rgba(0,0,0,0.02)] hover:shadow-[0_14px_36px_rgba(0,0,0,0.07)] hover:-translate-y-1 transition-all duration-500">
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs font-medium text-on-surface-variant px-3 py-1 rounded-full bg-background border border-outline-variant/70">
                  {isFrench ? 'Déploiement & Outils' : 'Delivery & Workflow'}
                </span>
                <span className="text-xs font-medium text-on-surface-variant tabular-nums">
                  {displaySkills.length}+ {isFrench ? 'outils' : 'tools'}
                </span>
              </div>

              <h3 className="font-headline-lg text-xl font-semibold text-primary tracking-[-0.02em] mb-2">
                {isFrench ? 'DevOps & Workflow' : 'DevOps & Workflow'}
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
                {isFrench
                  ? 'Conteneurisation, intégration continue et workflows propres prêts pour la production.'
                  : 'Containerization, automated pipelines, and clean production-ready delivery workflows.'}
              </p>
            </div>

            {/* Floating pill stack */}
            <div className="relative space-y-2.5">
              {rightList.slice(0, 4).map((skill, idx) => (
                <div
                  key={skill.id || skill.name}
                  className={`flex items-center justify-between gap-3 rounded-2xl bg-background border border-outline-variant/70 px-4 py-3 shadow-[0_6px_18px_rgba(0,0,0,0.04)] hover:translate-x-1 transition-all duration-300 ${
                    idx === 0 ? 'scale-100' : 'opacity-95'
                  }`}
                >
                  <span className="text-sm font-medium text-primary truncate">{skill.name}</span>
                  <span className="w-5 h-5 rounded-full bg-violet-600 text-white flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[13px] leading-none">check</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Skills;
