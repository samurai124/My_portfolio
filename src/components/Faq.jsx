import React from 'react';

function Faq({ faqs, openFaqs, toggleFaq, copy }) {
  return (
    <section className="px-4 md:px-margin-edge py-14 md:py-24" id="faq">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-4">
          <span className="type-kicker block mb-2">{copy.faq.kicker}</span>
          <h2 className="type-section-title mb-3">{copy.faq.title}</h2>
          <p className="type-section-lead">
            {copy.faq.description}
          </p>
        </div>
        <div className="lg:col-span-8 space-y-3">
          {faqs.map((faq, idx) => (
            <div key={idx} className="rounded-2xl bg-surface-container-low border border-outline-variant/70 px-5 sm:px-6 py-4 sm:py-5 transition-all">
              <button 
                onClick={() => toggleFaq(idx)}
                className="flex justify-between items-center w-full text-left font-medium hover:text-primary transition-colors focus:outline-none cursor-pointer gap-4"
              >
                <h3 className="font-headline-lg text-base sm:text-[17px] leading-snug tracking-[-0.015em] font-semibold text-primary">{faq.question}</h3>
                <span 
                  className="w-8 h-8 rounded-full bg-background border border-outline-variant/80 flex items-center justify-center text-on-surface-variant transition-transform duration-300 shrink-0"
                  style={{ transform: openFaqs[idx] ? "rotate(45deg)" : "rotate(0deg)" }}
                >
                  <span className="material-symbols-outlined text-base">add</span>
                </span>
              </button>
              <div 
                className={`overflow-hidden transition-all duration-300 ${
                  openFaqs[idx] ? "max-h-60 opacity-100 mt-3.5" : "max-h-0 opacity-0"
                }`}
              >
                <p className="type-body pt-3 border-t border-outline-variant/60">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Faq;
