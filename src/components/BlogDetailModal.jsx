import React, { useEffect } from 'react';

function BlogDetailModal({ selectedBlog, setSelectedBlog }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedBlog(null);
    };
    if (selectedBlog) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [selectedBlog, setSelectedBlog]);

  if (!selectedBlog) return null;

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-all"
      onClick={() => setSelectedBlog(null)}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="animate-modal-in bg-surface border border-outline-variant/80 rounded-[28px] w-full max-w-xl overflow-hidden relative shadow-[0_24px_64px_rgba(0,0,0,0.28)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex justify-between items-start border-b border-outline-variant/60 p-6">
          <div>
            <span className="inline-block bg-surface-container-low text-primary text-[11px] font-medium px-3 py-1 rounded-full border border-outline-variant/80">
              {selectedBlog.category}
            </span>
            <h3 className="text-xl font-semibold text-primary mt-3 tracking-[-0.02em] leading-snug">{selectedBlog.title}</h3>
            <div className="type-meta mt-1.5 flex items-center gap-2">
              <span>{selectedBlog.date}</span>
              <span>•</span>
              <span>{selectedBlog.readTime}</span>
            </div>
          </div>
          <button 
            onClick={() => setSelectedBlog(null)}
            className="w-9 h-9 rounded-full bg-surface-container-low border border-outline-variant/80 flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-on-primary hover:border-primary transition-all cursor-pointer shrink-0 ml-4"
            aria-label="Close blog article"
          >
            <span className="material-symbols-outlined text-base">close</span>
          </button>
        </div>
        
        {/* Modal Content */}
        <div className="p-6 overflow-y-auto max-h-[58vh] space-y-5">
          {selectedBlog.image && (
            <div className="w-full aspect-[16/9] rounded-2xl overflow-hidden border border-outline-variant/40">
              <img className="w-full h-full object-cover" src={selectedBlog.image} alt={selectedBlog.title} />
            </div>
          )}
          <div className="type-body whitespace-pre-line space-y-4 leading-relaxed">
            {selectedBlog.content}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="border-t border-outline-variant/60 px-6 py-4 flex justify-end">
          <button 
            onClick={() => setSelectedBlog(null)}
            className="bg-primary text-on-primary px-5 py-2.5 rounded-full text-xs font-medium hover:opacity-90 active:scale-95 transition-all cursor-pointer shadow-xs"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default BlogDetailModal;
