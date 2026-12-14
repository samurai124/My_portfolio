import React, { useState, useRef, useEffect } from 'react';

function Header({ darkMode, setDarkMode, setContactOpen, setActiveTab, activeSection, onOpenAdmin, language, setLanguage, copy, onOpenCv, onOpenCommandPalette }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const progressBarRef = useRef(null);

  const navItems = [
    { id: "home", label: copy.nav.home },
    { id: "projects", label: copy.nav.projects },
    { id: "skills", label: copy.nav.skills },
    { id: "services", label: copy.nav.services }
  ];

  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const bar = progressBarRef.current;
      if (!bar) return;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };
    const onScroll = () => {
      if (document.visibilityState === 'hidden') {
        updateProgress();
      } else if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };
    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header className="w-full h-16 md:h-20 sticky top-0 z-40 bg-background/85 backdrop-blur-xl border-b border-outline-variant/50">
      <div className="flex justify-between items-center gap-4 px-4 md:px-margin-edge w-full max-w-7xl mx-auto h-full">
        {/* Brand */}
        <a
          className="font-headline-lg text-[17px] md:text-lg font-semibold text-primary tracking-[-0.025em] whitespace-nowrap shrink-0 hover:opacity-75 transition-opacity"
          href="#home"
        >
          Hamza Zaidi
        </a>

        {/* Centered Navigation */}
        <nav className="hidden lg:flex items-center gap-7">
          {navItems.map(item => (
            <a
              key={item.id}
              className={`transition-colors font-body-md text-[13.5px] tracking-[-0.01em] whitespace-nowrap ${
                activeSection === item.id 
                  ? "text-primary font-semibold" 
                  : "text-on-surface-variant hover:text-primary font-medium"
              }`}
              href={`#${item.id}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Minimal Right Actions */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={onOpenCommandPalette}
            className="h-9 w-9 inline-flex items-center justify-center rounded-full text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-all cursor-pointer"
            title="Search (⌘K)"
            aria-label="Open Command Palette"
          >
            <span className="material-symbols-outlined text-[18px]">search</span>
          </button>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="h-9 w-9 inline-flex items-center justify-center rounded-full text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-all cursor-pointer"
            title="Toggle Light/Dark Mode"
            aria-label="Toggle Light/Dark Mode"
          >
            <span className="material-symbols-outlined text-[18px]">
              {darkMode ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          {/* Compact Utility & Mobile Nav Popover */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setMenuOpen(prev => !prev)}
              className={`h-9 w-9 inline-flex items-center justify-center rounded-full transition-all cursor-pointer ${
                menuOpen
                  ? "bg-surface-container text-primary"
                  : "text-on-surface-variant hover:text-primary hover:bg-surface-container-low"
              }`}
              title="Menu"
              aria-label="Menu"
              aria-expanded={menuOpen}
            >
              <span className="material-symbols-outlined text-[19px]">{menuOpen ? 'close' : 'menu'}</span>
            </button>

            {menuOpen && (
              <div className="animate-popover-in absolute right-0 mt-2.5 w-56 rounded-2xl bg-background/95 backdrop-blur-xl border border-outline-variant/80 shadow-[0_14px_40px_rgba(0,0,0,0.12)] p-2 z-50">
                {/* Mobile/Tablet Nav Links */}
                <div className="lg:hidden pb-1.5 mb-1.5 border-b border-outline-variant/60 space-y-0.5">
                  {navItems.map(item => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center justify-between px-3 py-2 rounded-xl text-sm transition-colors ${
                        activeSection === item.id
                          ? "bg-surface-container text-primary font-semibold"
                          : "text-on-surface-variant hover:text-primary hover:bg-surface-container-low"
                      }`}
                    >
                      <span>{item.label}</span>
                    </a>
                  ))}
                </div>

                {/* Secondary Actions */}
                <div className="space-y-0.5">
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenCv();
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors cursor-pointer text-left"
                  >
                    <span className="material-symbols-outlined text-base">description</span>
                    <span>{copy.nav.cv}</span>
                  </button>

                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenAdmin();
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors cursor-pointer text-left"
                  >
                    <span className="material-symbols-outlined text-base">admin_panel_settings</span>
                    <span>{copy.nav.studio}</span>
                  </button>

                  <button
                    onClick={() => {
                      setLanguage(language === 'en' ? 'fr' : 'en');
                      setMenuOpen(false);
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors cursor-pointer text-left"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-base">translate</span>
                      <span>{copy.nav.changeLanguage}</span>
                    </span>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-surface-container text-primary">
                      {language === 'en' ? 'FR' : 'EN'}
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>

          <button 
            onClick={() => {
              setActiveTab("message");
              setContactOpen(true);
            }}
            className="ml-1 h-9 px-4.5 inline-flex items-center justify-center rounded-full bg-primary text-on-primary text-xs hover:opacity-90 active:scale-95 transition-all font-medium whitespace-nowrap cursor-pointer shadow-[0_6px_18px_rgba(0,0,0,0.16)] dark:shadow-[0_6px_18px_rgba(255,255,255,0.12)]"
          >
            {copy.nav.contact}
          </button>
        </div>
      </div>

      {/* Smooth GPU-composited scroll progress indicator */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-transparent overflow-hidden"
      >
        <div
          ref={progressBarRef}
          style={{ transform: 'scaleX(0)' }}
          className="h-full w-full origin-left bg-primary/70 will-change-transform"
        />
      </div>
    </header>
  );
}

export default Header;
