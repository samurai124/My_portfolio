import React from 'react';
import Reveal from './Reveal';

function Footer({ copy }) {
  const cvUrl = 'https://docs.google.com/document/d/1ODKpVIIGCXNVGsjxuZ6ZHz4bE8-KjTEwVXayTTfWFQI/edit?usp=sharing';

  return (
    <footer className="w-full pt-14 pb-10 bg-surface-container-low border-t border-outline-variant/60">
      <Reveal variant="up" duration={650} className="max-w-7xl mx-auto px-4 md:px-margin-edge">
        <div className="grid grid-cols-4 md:grid-cols-12 gap-gutter mb-12">
          <div className="col-span-4 md:col-span-4">
            <h2 className="font-display-xl text-2xl md:text-3xl leading-none font-semibold text-primary tracking-[-0.03em]">
              Hamza Zaidi
            </h2>
            <p className="text-on-surface-variant text-sm mt-3.5 max-w-xs leading-relaxed">
              {copy.footer.description}
            </p>
          </div>
          <div className="col-span-2 md:col-span-2 mt-6 md:mt-0">
            <p className="type-kicker text-primary mb-4 font-semibold">{copy.footer.pages}</p>
            <ul className="space-y-2.5 text-sm">
              {[
                { id: 'home', label: copy.nav.home },
                { id: 'projects', label: copy.nav.projects },
                { id: 'skills', label: copy.nav.skills },
                { id: 'services', label: copy.nav.services },
                { id: 'about', label: copy.nav.about }
              ].map(item => (
                <li key={item.id}>
                  <a className="font-body-md text-on-surface-variant hover:text-primary transition-colors" href={`#${item.id}`}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 md:col-span-2 mt-6 md:mt-0">
            <p className="type-kicker text-primary mb-4 font-semibold">{copy.footer.writings}</p>
            <ul className="space-y-2.5 text-sm">
              <li><a className="font-body-md text-on-surface-variant hover:text-primary transition-colors" href="#blog">{copy.footer.blogArticles}</a></li>
            </ul>
          </div>
          <div className="col-span-4 md:col-span-4 mt-6 md:mt-0">
            <p className="type-kicker text-primary mb-4 font-semibold">{copy.footer.connect}</p>
            <div className="flex gap-2.5">
              <a 
                className="w-9 h-9 rounded-full bg-background border border-outline-variant/80 flex items-center justify-center hover:bg-primary hover:text-on-primary hover:border-primary transition-all text-on-surface-variant shadow-xs" 
                href="https://github.com/samurai124"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
              >
                <span className="material-symbols-outlined text-sm">terminal</span>
              </a>
              <a 
                className="w-9 h-9 rounded-full bg-background border border-outline-variant/80 flex items-center justify-center hover:bg-primary hover:text-on-primary hover:border-primary transition-all text-on-surface-variant shadow-xs" 
                href="https://www.linkedin.com/in/hamza-zaidi-b2a6b7351"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
              >
                <span className="material-symbols-outlined text-sm">code</span>
              </a>
              <a 
                className="w-9 h-9 rounded-full bg-background border border-outline-variant/80 flex items-center justify-center hover:bg-primary hover:text-on-primary hover:border-primary transition-all text-on-surface-variant shadow-xs" 
                href="mailto:hamzazaidi253@gmail.com"
                aria-label="Email Hamza Zaidi"
              >
                <span className="material-symbols-outlined text-sm">cloud</span>
              </a>
            </div>
            <div className="mt-4 space-y-1.5 text-sm text-on-surface-variant">
              <a href="mailto:hamzazaidi253@gmail.com" className="block hover:text-primary transition-colors">
                hamzazaidi253@gmail.com
              </a>
              <a href="tel:0626640792" className="block hover:text-primary transition-colors">
                0626640792
              </a>
              <a
                href={cvUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex mt-2.5 items-center gap-1.5 px-4 py-1.5 border border-outline-variant/80 text-primary bg-background hover:bg-primary hover:text-on-primary hover:border-primary rounded-full transition-all text-xs font-medium shadow-xs"
              >
                <span className="material-symbols-outlined text-sm">description</span>
                <span>{copy.footer.viewCv}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-outline-variant/60 pt-8 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="type-meta">© {new Date().getFullYear()} Hamza Zaidi. {copy.footer.rights}</p>
          <div className="flex gap-5">
            <a className="type-meta hover:text-primary transition-colors" href="#home">Style Guide</a>
            <a className="type-meta hover:text-primary transition-colors" href="#home">Licenses</a>
            <a className="type-meta hover:text-primary transition-colors" href="#home">Changelog</a>
          </div>
        </div>
      </Reveal>
    </footer>
  );
}

export default Footer;
