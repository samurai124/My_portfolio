import React, { useEffect } from 'react';

const PROJECT_TYPES = [
  'Full-Stack Web App',
  'React Frontend',
  'REST API Backend',
  'Authentication & Roles',
  'Docker / Deployment'
];

function ContactModal({
  contactOpen,
  setContactOpen,
  activeTab,
  setActiveTab,
  messageForm,
  setMessageForm,
  messageFormErrors,
  messageFormSuccess,
  handleMessageSubmit,
  bookingForm,
  setBookingForm,
  bookingFormErrors,
  bookingFormSuccess,
  handleBookingSubmit,
  upcomingDates,
  timeSlots,
  copy
}) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setContactOpen(false);
    };
    if (contactOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [contactOpen, setContactOpen]);

  if (!contactOpen) return null;

  const isFrench = copy?.nav?.skills === 'Compétences' || copy?.projects?.filters?.all === 'Tous';

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-md overflow-y-auto"
      onClick={() => setContactOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div
        className="animate-modal-in w-full max-w-xl bg-background border border-outline-variant/80 rounded-[28px] sm:rounded-[32px] overflow-hidden relative shadow-[0_30px_90px_rgba(0,0,0,0.4)] my-auto flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 sm:px-8 pt-6 sm:pt-7 pb-5 flex justify-between items-start gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant/70 text-[11px] font-medium text-on-surface-variant mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>{isFrench ? 'Réponse rapide sous 24h' : 'Typically replies within 24h'}</span>
            </div>
            <h3
              id="contact-modal-title"
              className="font-headline-lg text-2xl sm:text-[1.65rem] font-semibold text-primary tracking-[-0.03em] leading-tight"
            >
              {copy.contact.heading}
            </h3>
            <p className="text-sm text-on-surface-variant mt-1">{copy.contact.subheading}</p>
          </div>

          <button
            type="button"
            onClick={() => setContactOpen(false)}
            className="w-9 h-9 rounded-full bg-surface-container-low border border-outline-variant/80 flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-on-primary hover:border-primary transition-all cursor-pointer shrink-0"
            aria-label={isFrench ? 'Fermer le formulaire' : 'Close form'}
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        {/* Segmented Pill Tabs */}
        <div className="px-6 sm:px-8 pb-5">
          <div className="grid grid-cols-2 p-1 rounded-full bg-surface-container-low border border-outline-variant/70">
            <button
              type="button"
              onClick={() => setActiveTab('message')}
              className={`py-2.5 px-4 rounded-full text-xs font-medium transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                activeTab === 'message'
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">mail</span>
              <span>{copy.contact.messageTab}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('call')}
              className={`py-2.5 px-4 rounded-full text-xs font-medium transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                activeTab === 'call'
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">calendar_month</span>
              <span>{copy.contact.callTab}</span>
            </button>
          </div>
        </div>

        {/* Scrollable Form Body */}
        <div className="px-6 sm:px-8 pb-6 overflow-y-auto flex-1">
          <div key={activeTab} className="animate-card-enter">
          {activeTab === 'message' ? (
            messageFormSuccess ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 flex items-center justify-center mx-auto">
                  <span className="material-symbols-outlined text-3xl">check</span>
                </div>
                <h4 className="font-headline-lg text-xl font-semibold text-primary tracking-[-0.02em]">
                  {copy.contact.successTitle}
                </h4>
                <p className="text-on-surface-variant text-sm max-w-sm mx-auto leading-relaxed">
                  {copy.contact.successText}
                </p>
              </div>
            ) : (
              <form onSubmit={handleMessageSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-medium text-on-surface-variant mb-1.5">
                      {copy.contact.nameLabel}
                    </label>
                    <input
                      type="text"
                      value={messageForm.name}
                      onChange={(e) => setMessageForm(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full bg-surface-container-low border border-outline-variant/80 focus:border-primary px-4 py-3 rounded-2xl focus:outline-none text-sm text-primary placeholder:text-on-surface-variant/60 transition-colors"
                      placeholder={copy.contact.namePlaceholder}
                    />
                    {messageFormErrors.name && <p className="text-xs text-error mt-1.5">{messageFormErrors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-on-surface-variant mb-1.5">
                      {copy.contact.emailLabel}
                    </label>
                    <input
                      type="email"
                      value={messageForm.email}
                      onChange={(e) => setMessageForm(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full bg-surface-container-low border border-outline-variant/80 focus:border-primary px-4 py-3 rounded-2xl focus:outline-none text-sm text-primary placeholder:text-on-surface-variant/60 transition-colors"
                      placeholder={copy.contact.emailPlaceholder}
                    />
                    {messageFormErrors.email && <p className="text-xs text-error mt-1.5">{messageFormErrors.email}</p>}
                  </div>
                </div>

                {/* Project Type Pills */}
                <div>
                  <label className="block text-xs font-medium text-on-surface-variant mb-2">
                    {copy.contact.projectType}
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {PROJECT_TYPES.map((type) => {
                      const active = messageForm.projectType === type;
                      return (
                        <button
                          type="button"
                          key={type}
                          onClick={() => setMessageForm(prev => ({ ...prev, projectType: type }))}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                            active
                              ? 'bg-primary text-on-primary shadow-xs'
                              : 'bg-surface-container-low border border-outline-variant/80 text-on-surface-variant hover:text-primary hover:border-primary/40'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-on-surface-variant mb-1.5">
                    {copy.contact.briefLabel}
                  </label>
                  <textarea
                    rows="4"
                    value={messageForm.message}
                    onChange={(e) => setMessageForm(prev => ({ ...prev, message: e.target.value }))}
                    className="w-full bg-surface-container-low border border-outline-variant/80 focus:border-primary px-4 py-3 rounded-2xl focus:outline-none text-sm text-primary placeholder:text-on-surface-variant/60 transition-colors resize-none"
                    placeholder={copy.contact.briefPlaceholder}
                  />
                  {messageFormErrors.message && <p className="text-xs text-error mt-1.5">{messageFormErrors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full h-11 rounded-full bg-primary text-on-primary text-xs sm:text-[13px] font-medium hover:opacity-90 active:scale-[0.99] transition-all cursor-pointer shadow-[0_8px_24px_rgba(0,0,0,0.18)] dark:shadow-[0_8px_24px_rgba(255,255,255,0.1)] inline-flex items-center justify-center gap-2"
                >
                  <span>{copy.contact.send}</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_outward</span>
                </button>
                {messageFormErrors.submit && (
                  <p className="text-xs text-error mt-1.5 text-center">{messageFormErrors.submit}</p>
                )}
              </form>
            )
          ) : bookingFormSuccess ? (
            <div className="py-12 text-center space-y-3">
              <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 flex items-center justify-center mx-auto">
                <span className="material-symbols-outlined text-3xl">check</span>
              </div>
              <h4 className="font-headline-lg text-xl font-semibold text-primary tracking-[-0.02em]">
                {isFrench ? 'Appel Planifié !' : 'Strategy Call Booked!'}
              </h4>
              <p className="text-on-surface-variant text-sm max-w-sm mx-auto leading-relaxed">
                {isFrench ? (
                  <>
                    Votre échange est prévu le <span className="font-semibold text-primary">{bookingForm.date}</span> à{' '}
                    <span className="font-semibold text-primary">{bookingForm.slot}</span>. Vérifiez votre boîte mail pour l’invitation.
                  </>
                ) : (
                  <>
                    Your alignment session is scheduled for <span className="font-semibold text-primary">{bookingForm.date}</span> at{' '}
                    <span className="font-semibold text-primary">{bookingForm.slot}</span>. Check your inbox for the calendar invite.
                  </>
                )}
              </p>
            </div>
          ) : (
            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-on-surface-variant mb-1.5">
                    {copy.contact.nameLabel}
                  </label>
                  <input
                    type="text"
                    value={bookingForm.name}
                    onChange={(e) => setBookingForm(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full bg-surface-container-low border border-outline-variant/80 focus:border-primary px-4 py-3 rounded-2xl focus:outline-none text-sm text-primary placeholder:text-on-surface-variant/60 transition-colors"
                    placeholder={copy.contact.namePlaceholder}
                  />
                  {bookingFormErrors.name && <p className="text-xs text-error mt-1.5">{bookingFormErrors.name}</p>}
                </div>
                <div>
                  <label className="block text-xs font-medium text-on-surface-variant mb-1.5">
                    {copy.contact.emailLabel}
                  </label>
                  <input
                    type="email"
                    value={bookingForm.email}
                    onChange={(e) => setBookingForm(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full bg-surface-container-low border border-outline-variant/80 focus:border-primary px-4 py-3 rounded-2xl focus:outline-none text-sm text-primary placeholder:text-on-surface-variant/60 transition-colors"
                    placeholder={copy.contact.emailPlaceholder}
                  />
                  {bookingFormErrors.email && <p className="text-xs text-error mt-1.5">{bookingFormErrors.email}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-on-surface-variant mb-2">
                  {isFrench ? 'Choisir une date *' : 'Select Date *'}
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {upcomingDates.map((date) => {
                    const valString = date.toISOString().split('T')[0];
                    const selected = bookingForm.date === valString;
                    return (
                      <button
                        type="button"
                        key={valString}
                        onClick={() => setBookingForm(prev => ({ ...prev, date: valString }))}
                        className={`py-2.5 px-2 text-center rounded-2xl border transition-all cursor-pointer ${
                          selected
                            ? 'bg-primary text-on-primary border-primary shadow-sm'
                            : 'bg-surface-container-low border-outline-variant/80 hover:border-primary/40 text-on-surface-variant hover:text-primary'
                        }`}
                      >
                        <span className="block text-[10px] uppercase tracking-wider opacity-75">
                          {date.toLocaleDateString(isFrench ? 'fr-FR' : 'en-US', { weekday: 'short' })}
                        </span>
                        <span className="block text-base font-semibold mt-0.5 tabular-nums">{date.getDate()}</span>
                      </button>
                    );
                  })}
                </div>
                {bookingFormErrors.date && <p className="text-xs text-error mt-1.5">{bookingFormErrors.date}</p>}
              </div>

              <div>
                <label className="block text-xs font-medium text-on-surface-variant mb-2">
                  {isFrench ? 'Choisir un créneau *' : 'Select Time Slot *'}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {timeSlots.map((slot) => {
                    const selected = bookingForm.slot === slot;
                    return (
                      <button
                        type="button"
                        key={slot}
                        onClick={() => setBookingForm(prev => ({ ...prev, slot }))}
                        className={`py-2.5 px-4 text-center rounded-full border text-xs font-medium transition-all cursor-pointer ${
                          selected
                            ? 'bg-primary text-on-primary border-primary shadow-sm'
                            : 'bg-surface-container-low border-outline-variant/80 hover:border-primary/40 text-on-surface-variant hover:text-primary'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
                {bookingFormErrors.slot && <p className="text-xs text-error mt-1.5">{bookingFormErrors.slot}</p>}
              </div>

              <button
                type="submit"
                className="w-full h-11 rounded-full bg-primary text-on-primary text-xs sm:text-[13px] font-medium hover:opacity-90 active:scale-[0.99] transition-all cursor-pointer shadow-[0_8px_24px_rgba(0,0,0,0.18)] dark:shadow-[0_8px_24px_rgba(255,255,255,0.1)] inline-flex items-center justify-center gap-2"
              >
                <span>{copy.contact.book}</span>
                <span className="material-symbols-outlined text-[16px]">arrow_outward</span>
              </button>
              {bookingFormErrors.submit && (
                <p className="text-xs text-error mt-1.5 text-center">{bookingFormErrors.submit}</p>
              )}
            </form>
          )}
          </div>
        </div>

        {/* Direct Contact Quick Strip */}
        <div className="border-t border-outline-variant/60 bg-surface-container-low/70 px-6 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-on-surface-variant">
          <a
            href="mailto:hamzazaidi253@gmail.com"
            className="inline-flex items-center gap-1.5 hover:text-primary transition-colors font-medium"
          >
            <span className="material-symbols-outlined text-[15px]">alternate_email</span>
            <span>hamzazaidi253@gmail.com</span>
          </a>
          <div className="flex items-center gap-4">
            <a href="tel:0626640792" className="hover:text-primary transition-colors tabular-nums">
              0626640792
            </a>
            <a
              href="https://www.linkedin.com/in/hamza-zaidi-b2a6b7351"
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary transition-colors"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactModal;
