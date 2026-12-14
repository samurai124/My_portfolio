import React from 'react';
import Reveal from './Reveal';

const DEFAULT_SERVICES = {
  en: [
    {
      id: 'srv-1',
      code: '01',
      title: 'Full-Stack Web Applications',
      description: 'End-to-end web products built with React interfaces connected to clean, scalable Spring Boot or Laravel backends.',
      highlights: ['React & TypeScript', 'Responsive UI', 'End-to-End Delivery'],
      icon: 'web',
      images: []
    },
    {
      id: 'srv-2',
      code: '02',
      title: 'REST APIs & Authentication',
      description: 'Secure multi-layer APIs with JWT authentication, role-based access control, validation, and well-structured documentation.',
      highlights: ['Spring Boot', 'Laravel', 'JWT & RBAC'],
      icon: 'api',
      images: []
    },
    {
      id: 'srv-3',
      code: '03',
      title: 'Database Design & Optimization',
      description: 'Normalized relational schemas, migrations, indexing strategies, and reliable data persistence with PostgreSQL and MySQL.',
      highlights: ['PostgreSQL', 'MySQL', 'Supabase / RLS'],
      icon: 'database',
      images: []
    },
    {
      id: 'srv-4',
      code: '04',
      title: 'Docker & CI/CD Deployment',
      description: 'Reproducible containerized environments, automated test & build pipelines, and production-ready cloud deployments.',
      highlights: ['Docker Compose', 'GitHub Actions', 'Nginx & Linux'],
      icon: 'deployed_code',
      images: []
    }
  ],
  fr: [
    {
      id: 'srv-1',
      code: '01',
      title: 'Applications Web Full-Stack',
      description: 'Conception et développement complet d’applications web modernes avec interfaces React connectées à des backends Spring Boot ou Laravel.',
      highlights: ['React & TypeScript', 'UI Responsive', 'Livraison Complète'],
      icon: 'web',
      images: []
    },
    {
      id: 'srv-2',
      code: '02',
      title: 'APIs REST & Authentification',
      description: 'APIs sécurisées en couches avec authentification JWT, gestion des rôles (RBAC), validation des données et documentation claire.',
      highlights: ['Spring Boot', 'Laravel', 'JWT & RBAC'],
      icon: 'api',
      images: []
    },
    {
      id: 'srv-3',
      code: '03',
      title: 'Architecture Base de Données',
      description: 'Modélisation relationnelle, migrations, indexation et optimisation des requêtes avec PostgreSQL, MySQL et Supabase.',
      highlights: ['PostgreSQL', 'MySQL', 'Supabase / RLS'],
      icon: 'database',
      images: []
    },
    {
      id: 'srv-4',
      code: '04',
      title: 'Déploiement Docker & CI/CD',
      description: 'Conteneurisation reproductible, pipelines automatisés d’intégration continue et mise en production fiable sur serveur ou cloud.',
      highlights: ['Docker Compose', 'GitHub Actions', 'Nginx & Linux'],
      icon: 'deployed_code',
      images: []
    }
  ]
};

function Services({ services = [], copy }) {
  const isFrench = copy?.nav?.skills === 'Compétences' || copy?.services?.kicker === '[ Services ]';
  const displayServices =
    services && services.length > 0
      ? services
      : isFrench
        ? DEFAULT_SERVICES.fr
        : DEFAULT_SERVICES.en;

  return (
    <section className="px-4 md:px-margin-edge py-14 md:py-24" id="services">
      <Reveal variant="up" className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
        <div>
          <span className="type-kicker block mb-2">{copy.services.kicker}</span>
          <h2 className="type-section-title">{copy.services.title}</h2>
        </div>
        <p className="type-section-lead max-w-md">
          {copy.services.description}
        </p>
      </Reveal>

      <div className="space-y-4">
        {displayServices.map((service, idx) => {
          const images = Array.isArray(service.images) ? service.images.filter(Boolean) : [];
          const highlights = Array.isArray(service.highlights) ? service.highlights : [];

          return (
            <Reveal key={service.id || idx} variant="up" delay={idx * 85}>
              <div className="group rounded-[28px] bg-surface-container-low border border-outline-variant/70 p-6 md:p-8 shadow-[0_2px_16px_rgba(0,0,0,0.02)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.07)] hover:-translate-y-0.5 transition-all duration-500">
                <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-5">
                  <div className="flex md:col-span-1 items-center gap-3">
                    <span className="px-2.5 py-1 rounded-full bg-background border border-outline-variant/80 text-on-surface-variant text-xs font-medium tabular-nums group-hover:bg-primary group-hover:text-on-primary group-hover:border-primary transition-colors duration-300">
                      {service.code || String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="md:col-span-6">
                    <h4 className="type-card-title text-lg md:text-xl mb-2 text-primary">{service.title}</h4>
                    <p className="type-body md:pr-4">{service.description}</p>
                  </div>
                  <div className="md:col-span-5 flex flex-wrap md:justify-end items-center gap-2.5">
                    {images.length > 0 ? (
                      images.map((img, i) => (
                        <div key={i} className="w-32 h-20 rounded-2xl bg-surface-container-highest overflow-hidden border border-outline-variant/50 relative shadow-xs">
                          <img 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                            alt={service.title} 
                            src={img}
                          />
                        </div>
                      ))
                    ) : (
                      highlights.map((tag) => (
                        <span
                          key={tag}
                          className="px-3.5 py-1.5 rounded-full bg-background border border-outline-variant/80 text-xs font-medium text-primary shadow-[0_2px_10px_rgba(0,0,0,0.02)] group-hover:border-primary/30 transition-colors duration-300"
                        >
                          {tag}
                        </span>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export default Services;
