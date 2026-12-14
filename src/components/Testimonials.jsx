import React from 'react';

function Testimonials({ testimonials, testimonialsContainerRef, scrollTestimonials, copy }) {
  return (
    <section className="px-4 md:px-margin-edge py-14 md:py-24 overflow-hidden">
      <div className="flex justify-between items-end mb-10 gap-4">
        <div>
          <span className="type-kicker block mb-2">{copy.focus.kicker}</span>
          <h2 className="type-section-title">{copy.focus.title}</h2>
          <p className="type-section-lead mt-2.5 max-w-lg">
            {copy.focus.description}
          </p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => scrollTestimonials('left')}
            className="w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant/80 flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary/40 active:scale-95 transition-all cursor-pointer shadow-xs"
            aria-label="Previous testimonial"
          >
            <span className="material-symbols-outlined text-base">chevron_left</span>
          </button>
          <button 
            onClick={() => scrollTestimonials('right')}
            className="w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant/80 flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary/40 active:scale-95 transition-all cursor-pointer shadow-xs"
            aria-label="Next testimonial"
          >
            <span className="material-symbols-outlined text-base">chevron_right</span>
          </button>
        </div>
      </div>

      <div 
        ref={testimonialsContainerRef}
        className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory no-scrollbar scroll-smooth"
      >
        {testimonials.map((t, idx) => {
          const isDarkFeature = idx % 3 === 1;
          return (
            <div 
              key={t.id} 
              className={`min-w-[290px] sm:min-w-[340px] md:min-w-[390px] max-w-[430px] snap-start rounded-[28px] p-7 md:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                isDarkFeature
                  ? 'bg-primary text-on-primary shadow-[0_16px_42px_rgba(0,0,0,0.16)]'
                  : 'bg-surface-container-low border border-outline-variant/70 text-on-surface shadow-[0_2px_16px_rgba(0,0,0,0.03)]'
              }`}
            >
              <div>
                <span className={`material-symbols-outlined text-3xl mb-4 block ${isDarkFeature ? 'opacity-50' : 'text-primary opacity-35'}`}>
                  format_quote
                </span>
                <p className={`font-body-md mb-8 text-[15px] leading-[1.65] ${isDarkFeature ? 'text-on-primary/95' : 'text-on-surface'}`}>
                  {t.quote}
                </p>
              </div>
              <div className={`flex items-center gap-3 pt-4 border-t ${isDarkFeature ? 'border-on-primary/15' : 'border-outline-variant/60'}`}>
                <div className="w-10 h-10 rounded-full bg-surface-container-highest overflow-hidden border border-outline-variant/30 shrink-0">
                  <img className="w-full h-full object-cover" src={t.image} alt={t.name} />
                </div>
                <div>
                  <p className={`font-semibold text-sm ${isDarkFeature ? 'text-on-primary' : 'text-primary'}`}>{t.name}</p>
                  <p className={`text-xs ${isDarkFeature ? 'text-on-primary/65' : 'text-on-surface-variant'}`}>{t.role}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Testimonials;
