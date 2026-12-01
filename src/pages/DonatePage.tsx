import React, { useState, useEffect, useMemo } from 'react';
import {
  Heart,
  HeartHandshake,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  Lock
} from 'lucide-react';

interface DonatePageProps {
  onNavigate: (page: string, params?: any) => void;
  initialCause?: string;
}

type CharityPartnerId = 'icrc' | 'feba' | 'unicef';

interface CharityPartner {
  id: CharityPartnerId;
  name: string;
  focus: string;
  category: string;
  categoryAccent: string;
  description: string;
  logo: string;
  donateUrl: string;
  domainLabel: string;
}

const CHARITY_PARTNERS: CharityPartner[] = [
  {
    id: 'icrc',
    name: 'International Red Cross',
    focus: 'ICRC — Global Humanitarian & Emergency Relief',
    category: 'Emergency Relief',
    categoryAccent: 'text-rose-600',
    description:
      'Provides urgent medical aid, emergency shelter, and protection for families affected by crises worldwide.',
    logo: '/logos/international-red-cross.svg',
    donateUrl: 'https://www.icrc.org/en/donate',
    domainLabel: 'icrc.org'
  },
  {
    id: 'feba',
    name: 'FEBA (European Food Banks Federation)',
    focus: 'Food Security & Hunger Relief Across Europe',
    category: 'Food Security',
    categoryAccent: 'text-indigo-600',
    description:
      'Rescues surplus food and supplies hundreds of European food banks supporting communities facing hunger.',
    logo: '/logos/feba.svg',
    donateUrl: 'https://donate.eurofoodbank.org/',
    domainLabel: 'donate.eurofoodbank.org'
  },
  {
    id: 'unicef',
    name: 'UNICEF Europe',
    focus: 'Children’s Rights, Health & Education',
    category: 'Children & Education',
    categoryAccent: 'text-sky-600',
    description:
      'Protects vulnerable children across Europe and beyond with healthcare, clean water, and learning access.',
    logo: '/logos/unicef-europe.svg',
    donateUrl: 'https://www.unicef.ie/donate/',
    domainLabel: 'unicef.ie'
  }
];

function resolveInitialPartner(initialCause?: string): CharityPartnerId {
  const lower = (initialCause || '').toLowerCase();
  if (lower.includes('feba') || lower.includes('food')) return 'feba';
  if (lower.includes('unicef') || lower.includes('youth') || lower.includes('education')) return 'unicef';
  return 'icrc';
}

export const DonatePage: React.FC<DonatePageProps> = ({ onNavigate, initialCause }) => {
  const [selectedPartnerId, setSelectedPartnerId] = useState<CharityPartnerId>(() =>
    resolveInitialPartner(initialCause)
  );
  const [redirecting, setRedirecting] = useState<boolean>(false);

  useEffect(() => {
    if (initialCause) {
      setSelectedPartnerId(resolveInitialPartner(initialCause));
    }
  }, [initialCause]);

  const selectedPartner = useMemo(
    () => CHARITY_PARTNERS.find((p) => p.id === selectedPartnerId) || CHARITY_PARTNERS[0],
    [selectedPartnerId]
  );

  const handleDonate = () => {
    setRedirecting(true);
    window.location.assign(selectedPartner.donateUrl);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
      {/* Breadcrumb & Hero Header */}
      <div className="space-y-4 text-center max-w-2xl mx-auto">
        <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium justify-center">
          <a
            href="#/home"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="hover:text-blue-600 transition"
          >
            Home
          </a>
          <span>/</span>
          <span className="text-blue-700 font-bold">Donate</span>
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200">
          <HeartHandshake className="w-3.5 h-3.5 text-blue-600" />
          <span>Official Humanitarian Partners</span>
        </span>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Select Charity Partner
        </h1>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Select one of our verified international humanitarian partners below to donate directly on their official portal.
        </p>
      </div>

      {/* Charity Partner Cards */}
      <section aria-label="Select Charity Partner" className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {CHARITY_PARTNERS.map((partner) => {
          const active = partner.id === selectedPartner.id;
          return (
            <button
              key={partner.id}
              type="button"
              onClick={() => setSelectedPartnerId(partner.id)}
              aria-pressed={active}
              className={`group text-left rounded-3xl p-6 border transition-all duration-200 flex flex-col justify-between gap-5 ${
                active
                  ? 'bg-white border-blue-600 ring-4 ring-blue-600/10 shadow-xl -translate-y-0.5'
                  : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-lg hover:-translate-y-0.5 shadow-sm'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200/80 p-2.5 flex items-center justify-center shrink-0">
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {active ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-blue-600 text-white shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Selected</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Verified Partner</span>
                    </span>
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className={`text-[11px] font-bold uppercase tracking-wider ${partner.categoryAccent}`}>
                    {partner.category}
                  </div>
                  <h2 className="text-lg font-extrabold text-slate-900 leading-snug">
                    {partner.name}
                  </h2>
                  <p className="text-xs font-medium text-slate-500">
                    {partner.focus}
                  </p>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {partner.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 text-slate-500 font-medium">
                  <Lock className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{partner.domainLabel}</span>
                </span>
                <span
                  className={`font-bold transition ${
                    active ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-700'
                  }`}
                >
                  Official Portal
                </span>
              </div>
            </button>
          );
        })}
      </section>

      {/* Direct Donate Action Bar */}
      <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 rounded-3xl p-6 sm:p-7 text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-center gap-4 min-w-0">
          <div className="w-12 h-12 rounded-2xl bg-white p-2 flex items-center justify-center shrink-0 shadow-sm">
            <img
              src={selectedPartner.logo}
              alt={selectedPartner.name}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="min-w-0">
            <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
              Selected Partner
            </div>
            <div className="text-base sm:text-lg font-extrabold text-white truncate">
              {selectedPartner.name}
            </div>
            <div className="text-xs text-slate-300 truncate">
              {selectedPartner.domainLabel}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleDonate}
          disabled={redirecting}
          className="h-12 px-7 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-500 hover:to-emerald-400 disabled:opacity-60 text-white font-extrabold text-sm shadow-lg shadow-blue-600/25 transition inline-flex items-center justify-center gap-2 shrink-0"
        >
          {redirecting ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Redirecting to Official Partner...</span>
            </>
          ) : (
            <>
              <Heart className="w-4 h-4" />
              <span>Donate Now</span>
              <ExternalLink className="w-4 h-4" />
            </>
          )}
        </button>
      </div>

      {/* Trust Note */}
      <div className="flex items-center justify-center gap-2 text-xs text-slate-500 text-center">
        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
        <span>
          100% of your donation goes directly to the selected organization via their official encrypted donation portal.
        </span>
      </div>
    </div>
  );
};
