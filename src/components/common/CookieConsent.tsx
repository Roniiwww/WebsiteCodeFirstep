import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  X,
  Check,
  Settings2,
  SlidersHorizontal,
  Info
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const STORAGE_KEY = 'giveback_cookie_consent_v1';

export interface CookiePreferences {
  essential: boolean;
  functional: boolean;
  analytics: boolean;
  savedAt: string;
}

export const CookieConsent: React.FC = () => {
  const { t } = useLanguage();
  const [showBanner, setShowBanner] = useState<boolean>(false);
  const [showModal, setShowModal] = useState<boolean>(false);

  // Preference switches
  const [functional, setFunctional] = useState<boolean>(true);
  const [analytics, setAnalytics] = useState<boolean>(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: CookiePreferences = JSON.parse(saved);
        setFunctional(parsed.functional ?? true);
        setAnalytics(parsed.analytics ?? true);
        setShowBanner(false);
      } else {
        const timer = setTimeout(() => setShowBanner(true), 500);
        return () => clearTimeout(timer);
      }
    } catch {
      setShowBanner(true);
    }
  }, []);

  // Listen for custom trigger to open preferences modal anytime (e.g. from Footer)
  useEffect(() => {
    const handleOpenModal = () => {
      setShowModal(true);
    };

    window.addEventListener('giveback_open_cookie_modal', handleOpenModal);
    return () => window.removeEventListener('giveback_open_cookie_modal', handleOpenModal);
  }, []);

  const savePreferences = (prefs: { functional: boolean; analytics: boolean }) => {
    const data: CookiePreferences = {
      essential: true,
      functional: prefs.functional,
      analytics: prefs.analytics,
      savedAt: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    setFunctional(prefs.functional);
    setAnalytics(prefs.analytics);
    setShowBanner(false);
    setShowModal(false);
  };

  const handleAcceptAll = () => {
    savePreferences({ functional: true, analytics: true });
  };

  const handleAcceptEssentialOnly = () => {
    savePreferences({ functional: false, analytics: false });
  };

  const handleSaveCustom = () => {
    savePreferences({ functional, analytics });
  };

  return (
    <>
      {/* 1. CLEAN PROFESSIONAL COOKIE NOTICE */}
      {showBanner && !showModal && (
        <aside
          aria-label="Cookie & Privacy Notice"
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-50 animate-in fade-in slide-in-from-bottom-4 duration-200"
        >
          <div className="bg-white border border-slate-200 shadow-lg rounded-xl p-4 sm:p-5 text-slate-800 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-slate-700 shrink-0" />
                <h3 className="font-semibold text-slate-900 text-sm">
                  {t('Cookie & Privacy Notice')}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowBanner(false)}
                aria-label={t('Close')}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-md hover:bg-slate-100 transition -mr-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {t('We use essential cookies to maintain secure sessions and optional cookies to remember your language and preferences.')}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <button
                type="button"
                onClick={handleAcceptAll}
                className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs rounded-lg transition"
              >
                {t('Accept all')}
              </button>

              <button
                type="button"
                onClick={handleAcceptEssentialOnly}
                className="px-3.5 py-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 font-medium text-xs rounded-lg transition"
              >
                {t('Essential only')}
              </button>

              <button
                type="button"
                onClick={() => setShowModal(true)}
                className="px-2.5 py-2 text-slate-500 hover:text-slate-900 font-medium text-xs rounded-lg hover:bg-slate-100 transition inline-flex items-center gap-1.5"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>{t('Preferences')}</span>
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* 2. COOKIE PREFERENCES MODAL */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-150"
          onClick={() => setShowModal(false)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between shrink-0">
              <div>
                <h3 className="font-semibold text-slate-900 text-base leading-tight">
                  {t('Cookie Preferences')}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {t('Manage your privacy and cookie settings')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                aria-label={t('Close')}
                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Categories List */}
            <div className="p-6 overflow-y-auto space-y-3.5 text-xs">
              {/* Strictly Necessary */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-slate-700" />
                    <span className="font-semibold text-slate-900 text-sm">
                      {t('Strictly Necessary Cookies')}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold text-slate-600 bg-white px-2.5 py-0.5 rounded-md border border-slate-200">
                    {t('Always Active')}
                  </span>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  {t('Required for core platform functionality such as authentication, security, and volunteer application state.')}
                </p>
              </div>

              {/* Functional & Language */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Settings2 className="w-4 h-4 text-slate-700" />
                    <span className="font-semibold text-slate-900 text-sm">
                      {t('Functional & Language Preferences')}
                    </span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={functional}
                      onChange={(e) => setFunctional(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-10 h-5 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-5 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-slate-900"></div>
                  </label>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  {t('Remembers your selected language (English, Albanian, Macedonian), filters, and saved opportunities.')}
                </p>
              </div>

              {/* Performance & Analytics */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Info className="w-4 h-4 text-slate-700" />
                    <span className="font-semibold text-slate-900 text-sm">
                      {t('Performance & Analytics')}
                    </span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={analytics}
                      onChange={(e) => setAnalytics(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-10 h-5 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-5 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-slate-900"></div>
                  </label>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  {t('Provides aggregated, anonymous insights so we can improve responsiveness for urgent community needs.')}
                </p>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleAcceptEssentialOnly}
                className="w-full sm:w-auto px-3.5 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-200/70 transition"
              >
                {t('Essential only')}
              </button>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleAcceptAll}
                  className="flex-1 sm:flex-none px-4 py-2 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 font-medium text-xs rounded-lg transition"
                >
                  {t('Accept all')}
                </button>
                <button
                  type="button"
                  onClick={handleSaveCustom}
                  className="flex-1 sm:flex-none px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs rounded-lg transition inline-flex items-center justify-center gap-1.5"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>{t('Save preferences')}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
