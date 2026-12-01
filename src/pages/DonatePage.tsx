import React, { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { CREDITS_PER_HOUR } from '../context/OpportunitiesContext';
import { useLanguage } from '../context/LanguageContext';
import {
  Heart,
  ShieldCheck,
  CheckCircle2,
  Gift,
  Sparkles,
  Mail,
  ArrowRight,
  AlertCircle,
  ExternalLink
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
  logo: string;
  donateUrl: string;
  impactBullet: string;
}

const PRESET_AMOUNTS = [10, 25, 50, 100, 250];

const CHARITY_PARTNERS: CharityPartner[] = [
  {
    id: 'icrc',
    name: 'International Red Cross',
    focus: 'ICRC — Global Humanitarian & Emergency Relief',
    logo: '/logos/international-red-cross.svg',
    donateUrl: 'https://www.icrc.org/en/donate',
    impactBullet: 'Directly supports International Red Cross humanitarian operations'
  },
  {
    id: 'feba',
    name: 'FEBA (European Food Banks Federation)',
    focus: 'Food Security & Hunger Relief Across Europe',
    logo: '/logos/feba.svg',
    donateUrl: 'https://donate.eurofoodbank.org/',
    impactBullet: 'Directly supports FEBA European food banks & hunger relief'
  },
  {
    id: 'unicef',
    name: 'UNICEF Europe',
    focus: 'Children’s Rights, Health & Education',
    logo: '/logos/unicef-europe.svg',
    donateUrl: 'https://www.unicef.ie/donate/',
    impactBullet: 'Directly supports UNICEF Europe children’s health & education'
  }
];

function resolveInitialPartner(initialCause?: string): CharityPartnerId {
  const lower = (initialCause || '').toLowerCase();
  if (lower.includes('feba') || lower.includes('food')) return 'feba';
  if (lower.includes('unicef') || lower.includes('youth') || lower.includes('education')) return 'unicef';
  return 'icrc';
}

function generateReceiptNumber(): string {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `GB-DON-${num}`;
}

export const DonatePage: React.FC<DonatePageProps> = ({ onNavigate, initialCause }) => {
  const { user } = useAuth();
  const { t } = useLanguage();

  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [selectedPreset, setSelectedPreset] = useState<number | 'custom'>(25);
  const [customAmount, setCustomAmount] = useState<string>('25');
  const [selectedPartnerId, setSelectedPartnerId] = useState<CharityPartnerId>(() =>
    resolveInitialPartner(initialCause)
  );

  const [donorName, setDonorName] = useState<string>(user?.name || '');
  const [donorEmail, setDonorEmail] = useState<string>(user?.email || '');
  const [isAnonymous, setIsAnonymous] = useState<boolean>(false);
  const [dedicationNote, setDedicationNote] = useState<string>('');
  const [emailReceipt, setEmailReceipt] = useState<boolean>(true);

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (initialCause) {
      setSelectedPartnerId(resolveInitialPartner(initialCause));
    }
  }, [initialCause]);

  const selectedPartner = useMemo(
    () => CHARITY_PARTNERS.find((p) => p.id === selectedPartnerId) || CHARITY_PARTNERS[0],
    [selectedPartnerId]
  );

  const effectiveAmount = useMemo(() => {
    if (selectedPreset !== 'custom') return selectedPreset;
    const parsed = Number(customAmount);
    return Number.isFinite(parsed) && parsed > 0 ? Math.round(parsed * 100) / 100 : 0;
  }, [selectedPreset, customAmount]);

  const sponsoredCredits = Math.round(effectiveAmount * 10);
  const sponsoredHours = Math.round((sponsoredCredits / CREDITS_PER_HOUR) * 10) / 10;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (effectiveAmount < 1) {
      setError(t('Please enter a donation amount of at least €1.'));
      return;
    }

    const cleanName = isAnonymous ? 'Anonymous Supporter' : donorName.trim() || 'Community Supporter';
    const cleanEmail = donorEmail.trim();

    if (cleanEmail && !cleanEmail.includes('@')) {
      setError(t('Please enter a valid email address for your receipt.'));
      return;
    }

    setSubmitting(true);

    const receiptNumber = generateReceiptNumber();

    try {
      if (cleanEmail && emailReceipt) {
        const savedSmtpUser = localStorage.getItem('giveback_smtp_user') || '';
        const savedSmtpPass = localStorage.getItem('giveback_smtp_pass') || '';

        fetch('/api/donation', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          keepalive: true,
          body: JSON.stringify({
            donorName: cleanName,
            donorEmail: cleanEmail,
            amountUsd: effectiveAmount,
            frequency,
            cause: selectedPartner.name,
            method: 'direct',
            receiptNumber,
            dedicationNote: dedicationNote.trim(),
            emailDonor: emailReceipt,
            smtpUser: savedSmtpUser,
            smtpPass: savedSmtpPass
          })
        }).catch(() => {});
      }

      window.location.assign(selectedPartner.donateUrl);
    } catch {
      setError('Something went wrong starting your donation. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      {/* Breadcrumb & Hero Header */}
      <div className="space-y-4">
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

        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>Support GiveBack™</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Fuel Community Action & Volunteer Rewards
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Keep GiveBack™ 100% free for nonprofits and neighbors while supporting our official humanitarian partners.
          </p>
        </div>
      </div>

      {/* Main Content: Donation Form & Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Donation Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-8 space-y-6"
        >
          {error && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
              <span>{error}</span>
            </div>
          )}

          {/* 1. Frequency Toggle */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              1. Contribution Frequency
            </label>
            <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl">
              <button
                type="button"
                onClick={() => setFrequency('one-time')}
                className={`py-2.5 rounded-lg text-xs font-bold transition ${
                  frequency === 'one-time'
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                One-Time Gift
              </button>
              <button
                type="button"
                onClick={() => setFrequency('monthly')}
                className={`py-2.5 rounded-lg text-xs font-bold transition ${
                  frequency === 'monthly'
                    ? 'bg-white text-emerald-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Monthly Supporter
              </button>
            </div>
          </div>

          {/* 2. Amount Picker (EUR) */}
          <div className="space-y-2.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              2. Select Amount (EUR)
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {PRESET_AMOUNTS.map((amt) => {
                const active = selectedPreset === amt;
                return (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => {
                      setSelectedPreset(amt);
                      setCustomAmount(String(amt));
                    }}
                    className={`py-2.5 rounded-xl text-sm font-extrabold border transition ${
                      active
                        ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200'
                    }`}
                  >
                    €{amt}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setSelectedPreset('custom')}
                className={`py-2.5 rounded-xl text-xs font-bold border transition ${
                  selectedPreset === 'custom'
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                Custom
              </button>
            </div>

            {selectedPreset === 'custom' && (
              <div className="relative pt-1">
                <span className="absolute left-3.5 top-3.5 text-sm font-bold text-slate-400">€</span>
                <input
                  type="number"
                  min="1"
                  step="1"
                  required
                  placeholder="Enter custom amount"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  className="w-full pl-8 pr-4 py-2.5 text-sm font-bold border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            )}

            {effectiveAmount > 0 && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2">
                <Gift className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  {sponsoredCredits.toLocaleString()} credits · {sponsoredHours} h
                </span>
              </div>
            )}
          </div>

          {/* 3. Select Charity Partner */}
          <div className="space-y-2.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              3. Select Charity Partner
            </label>
            <div className="space-y-2.5">
              {CHARITY_PARTNERS.map((partner) => {
                const active = partner.id === selectedPartner.id;
                return (
                  <button
                    key={partner.id}
                    type="button"
                    onClick={() => setSelectedPartnerId(partner.id)}
                    aria-pressed={active}
                    className={`w-full p-3.5 rounded-2xl border flex items-center justify-between gap-3 text-left transition ${
                      active
                        ? 'bg-blue-50/70 border-blue-600 ring-2 ring-blue-600/15 shadow-xs'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 p-1.5 flex items-center justify-center shrink-0">
                        <img
                          src={partner.logo}
                          alt={partner.name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-slate-900 truncate">{partner.name}</div>
                        <div className="text-[11px] text-slate-500 truncate">{partner.focus}</div>
                      </div>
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
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Donor Details (Optional) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                4. Your Information (Optional)
              </label>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isAnonymous}
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="rounded text-blue-600"
                />
                <span>Give anonymously</span>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {!isAnonymous && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Full Name (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Alex Morgan"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              )}

              <div className={isAnonymous ? 'sm:col-span-2' : ''}>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email for Receipt (Optional)
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={donorEmail}
                  onChange={(e) => setDonorEmail(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Dedication or Note (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. In support of humanitarian relief volunteers"
                value={dedicationNote}
                onChange={(e) => setDedicationNote(e.target.value)}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={emailReceipt}
                onChange={(e) => setEmailReceipt(e.target.checked)}
                className="rounded text-emerald-600"
              />
              <Mail className="w-3.5 h-3.5 text-slate-400" />
              <span>Email me a copy of my receipt</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={submitting || effectiveAmount < 1}
            className="w-full h-12 px-6 bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 disabled:opacity-60 text-white font-extrabold text-sm rounded-xl shadow-lg shadow-blue-600/20 transition flex items-center justify-center gap-2"
          >
            {submitting ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Redirecting to Official Partner...</span>
              </>
            ) : (
              <>
                <Heart className="w-4 h-4" />
                <span>
                  {`Donate €${effectiveAmount > 0 ? effectiveAmount.toFixed(2) : '0'}${
                    frequency === 'monthly' ? ' / mo' : ''
                  }`}
                </span>
                <ExternalLink className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </form>

        {/* Right Column: Live Summary & Transparency */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 rounded-3xl p-6 sm:p-7 text-white shadow-xl space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                Donation Summary
              </span>
              <Sparkles className="w-4 h-4 text-emerald-300" />
            </div>

            <div>
              <div className="text-3xl sm:text-4xl font-extrabold">
                €{effectiveAmount > 0 ? effectiveAmount.toFixed(2) : '0.00'}
                {frequency === 'monthly' && (
                  <span className="text-sm font-semibold text-slate-300 ml-1">/ month</span>
                )}
              </div>
              <p className="text-xs text-slate-300 mt-1">
                <span>Allocated to</span>{' '}
                <strong className="text-white">{selectedPartner.name}</strong>
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/10 border border-white/15 space-y-2 text-xs">
              <div className="font-bold text-white">What Your Gift Makes Possible</div>
              <ul className="space-y-1.5 text-slate-200">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{selectedPartner.impactBullet}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Keeps GiveBack™ 100% free for charities & families</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Supports urgent neighborhood aid & emergency kits</span>
                </li>
              </ul>
            </div>

            {user && (
              <button
                type="button"
                onClick={() => onNavigate('store')}
                className="w-full py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white transition flex items-center justify-center gap-1.5"
              >
                <Gift className="w-4 h-4 text-emerald-300" />
                <span>See Volunteer Gift Card Store</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <span>Where Every Euro Goes</span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <div className="flex justify-between font-semibold text-slate-700">
                  <span>Direct Community Supplies & Local Drives</span>
                  <span>70%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: '70%' }} />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between font-semibold text-slate-700">
                  <span>Volunteer Rewards & Gift Card Pool</span>
                  <span>20%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '20%' }} />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between font-semibold text-slate-700">
                  <span>Verification, Safety & Platform Hosting</span>
                  <span>10%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-slate-500 rounded-full" style={{ width: '10%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
