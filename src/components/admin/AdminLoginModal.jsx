import { useState, useEffect } from 'react';
import api from '../../services/api';

function AdminLoginModal({ isOpen, onClose, onLoginSuccess, showToast }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await api.login({ email, password });
      if (res.success) {
        showToast('Connexion administrateur réussie !', 'success');
        onLoginSuccess(res.data);
        onClose();
      } else {
        setError(res.message || 'Identifiants invalides');
      }
    } catch (err) {
      setError(err.message || 'Erreur de connexion au serveur backend');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="animate-modal-in bg-background border border-outline-variant/80 w-full max-w-md p-7 sm:p-8 rounded-[28px] sm:rounded-[32px] shadow-[0_30px_90px_rgba(0,0,0,0.45)] relative space-y-6 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 w-9 h-9 rounded-full bg-surface-container-low border border-outline-variant/80 flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-on-primary hover:border-primary transition-all cursor-pointer"
          aria-label="Fermer"
        >
          <span className="material-symbols-outlined text-[18px]">close</span>
        </button>

        {/* Header */}
        <div className="space-y-2 pr-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant/70 text-[11px] font-medium text-on-surface-variant">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Supabase Auth · RLS</span>
          </div>
          <h2 className="font-headline-lg text-2xl font-semibold text-primary tracking-[-0.03em]">
            Studio Administrateur
          </h2>
          <p className="text-on-surface-variant text-sm leading-relaxed">
            Gérez vos projets, articles, messages et réservations en temps réel.
          </p>
        </div>

        {error && (
          <div className="p-3.5 bg-error-container/50 border border-error/30 text-error rounded-2xl text-xs flex items-center gap-2">
            <span className="material-symbols-outlined text-base">error</span>
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-medium text-on-surface-variant block mb-1.5">
              Adresse Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@portfolio.com"
              className="w-full bg-surface-container-low border border-outline-variant/80 focus:border-primary rounded-2xl px-4 py-3 text-sm text-primary focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-on-surface-variant block mb-1.5">
              Mot de passe
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-surface-container-low border border-outline-variant/80 focus:border-primary rounded-2xl px-4 py-3 text-sm text-primary focus:outline-none transition-colors"
            />
          </div>

          <div className="pt-1">
            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 bg-primary text-on-primary rounded-full font-medium text-xs sm:text-[13px] hover:opacity-90 active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(0,0,0,0.18)] disabled:opacity-50"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-on-primary border-t-transparent rounded-full animate-spin" />
                  <span>Authentification...</span>
                </>
              ) : (
                <>
                  <span>Se connecter au Studio</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_outward</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AdminLoginModal;
