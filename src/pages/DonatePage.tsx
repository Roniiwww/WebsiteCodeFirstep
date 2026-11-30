import React, { useState, useEffect, useMemo } from 'react';
import { DonationRecord } from '../types';
import { useAuth } from '../context/AuthContext';
import { CREDITS_PER_HOUR } from '../context/OpportunitiesContext';
import { useLanguage } from '../context/LanguageContext';
import {
  Heart,
  ShieldCheck,
  CheckCircle2,
  Gift,
  Sparkles,
  Printer,
  Copy,
  Check,
  Mail,
  ArrowRight,
  AlertCircle,
  Target,
  RotateCcw,
  ExternalLink,
  Landmark,
  QrCode
} from 'lucide-react';
import confetti from 'canvas-confetti';
import QRCode from 'qrcode';

interface DonatePageProps {
  onNavigate: (page: string, params?: any) => void;
  initialCause?: string;
}

type BankId = 'raiffeisen' | 'credins';
type BankCurrency = 'EUR' | 'LEK' | 'USD' | 'CHF';

interface RedCrossBankAccount {
  currency: BankCurrency;
  accountNo: string;
  iban: string;
}

interface RedCrossBank {
  id: BankId;
  name: string;
  beneficiary: string;
  swift: string;
  badgeBg: string;
  badgeText: string;
  accounts: RedCrossBankAccount[];
}

const DONATIONS_KEY = 'giveback_donations_v2';
const GOAL_EUR = 2000;
const PRESET_AMOUNTS = [10, 25, 50, 100, 250];
const RED_CROSS_DONATE_URL = 'https://www.kksh.org.al/dhuroni/';
const ALBANIAN_RED_CROSS = {
  name: 'Albanian Red Cross',
  focus: 'Kryqi i Kuq Shqiptar — Humanitarian & Emergency Relief'
};

const RED_CROSS_BANKS: RedCrossBank[] = [
  {
    id: 'raiffeisen',
    name: 'Raiffeisen Bank',
    beneficiary: 'Kryqi i Kuq Shqiptar',
    swift: 'SGSBALTX',
    badgeBg: 'bg-amber-300 text-slate-900',
    badgeText: 'RB',
    accounts: [
      { currency: 'EUR', accountNo: '8020000135', iban: 'AL84202110130000008020000135' },
      { currency: 'LEK', accountNo: '0100000135', iban: 'AL33202110130000000100000135' },
      { currency: 'USD', accountNo: '8030000135', iban: 'AL69202110130000008030000135' },
      { currency: 'CHF', accountNo: '8010000135', iban: 'AL02202110130000008010000135' }
    ]
  },
  {
    id: 'credins',
    name: 'Credins Bank',
    beneficiary: 'Kryqi i Kuq Shqiptar',
    swift: 'CDISALTRXXX',
    badgeBg: 'bg-blue-700 text-white',
    badgeText: 'CB',
    accounts: [
      { currency: 'EUR', accountNo: '00000113576', iban: 'AL77212110160000000000113576' },
      { currency: 'LEK', accountNo: '00000105090', iban: 'AL85212110160000000000105090' },
      { currency: 'USD', accountNo: '00000178640', iban: 'AL19212110160000000000178640' }
    ]
  }
];

function generateReceiptNumber(): string {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `GB-DON-${num}`;
}

function formatEuro(value: number): string {
  return value.toLocaleString(undefined, {
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2
  });
}

function formatIbanGroups(iban: string): string {
  return iban.replace(/(.{4})/g, '$1 ').trim();
}

function buildBankQrPayload(params: {
  bankName: string;
  beneficiary: string;
  swift: string;
  currency: BankCurrency;
  iban: string;
  accountNo: string;
  amountEur: number;
  reference: string;
}): string {
  if (params.currency === 'EUR') {
    const amountLine = params.amountEur >= 1 ? `EUR${params.amountEur.toFixed(2)}` : '';
    return [
      'BCD',
      '002',
      '1',
      'SCT',
      params.swift,
      params.beneficiary,
      params.iban,
      amountLine,
      'CHAR',
      '',
      params.reference.slice(0, 140)
    ].join('\n');
  }

  return [
    `Beneficiary: ${params.beneficiary}`,
    `Bank: ${params.bankName}`,
    `Currency: ${params.currency}`,
    `Account: ${params.accountNo}`,
    `IBAN: ${params.iban}`,
    `SWIFT: ${params.swift}`,
    `Reference: ${params.reference}`
  ].join('\n');
}

export const DonatePage: React.FC<DonatePageProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const { t } = useLanguage();

  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [selectedPreset, setSelectedPreset] = useState<number | 'custom'>(25);
  const [customAmount, setCustomAmount] = useState<string>('25');
  const cause = ALBANIAN_RED_CROSS.name;

  const [selectedBankId, setSelectedBankId] = useState<BankId>('raiffeisen');
  const [selectedCurrency, setSelectedCurrency] = useState<BankCurrency>('EUR');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [receiptQrDataUrl, setReceiptQrDataUrl] = useState<string>('');

  const [donorName, setDonorName] = useState<string>(user?.name || '');
  const [donorEmail, setDonorEmail] = useState<string>(user?.email || '');
  const [isAnonymous, setIsAnonymous] = useState<boolean>(false);
  const [dedicationNote, setDedicationNote] = useState<string>('');
  const [emailReceipt, setEmailReceipt] = useState<boolean>(true);

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [emailNotice, setEmailNotice] = useState<string>('');
  const [completedReceipt, setCompletedReceipt] = useState<DonationRecord | null>(null);
  const [copiedReceipt, setCopiedReceipt] = useState<boolean>(false);

  const [donations, setDonations] = useState<DonationRecord[]>(() => {
    try {
      localStorage.removeItem('giveback_donations_v1');
      const saved = localStorage.getItem(DONATIONS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(DONATIONS_KEY, JSON.stringify(donations));
  }, [donations]);

  const activeBank = useMemo(
    () => RED_CROSS_BANKS.find((b) => b.id === selectedBankId) || RED_CROSS_BANKS[0],
    [selectedBankId]
  );

  const activeAccount = useMemo(
    () => activeBank.accounts.find((a) => a.currency === selectedCurrency) || activeBank.accounts[0],
    [activeBank, selectedCurrency]
  );

  const totalRaisedEur = useMemo(
    () => donations.reduce((sum, d) => sum + (Number(d.amountUsd) || 0), 0),
    [donations]
  );

  const progressPct = useMemo(
    () => Math.min(100, (totalRaisedEur / GOAL_EUR) * 100),
    [totalRaisedEur]
  );

  const displayPct = useMemo(
    () => Math.round((totalRaisedEur / GOAL_EUR) * 1000) / 10,
    [totalRaisedEur]
  );

  const remainingEur = Math.max(0, GOAL_EUR - totalRaisedEur);

  const effectiveAmount = useMemo(() => {
    if (selectedPreset !== 'custom') return selectedPreset;
    const parsed = Number(customAmount);
    return Number.isFinite(parsed) && parsed > 0 ? Math.round(parsed * 100) / 100 : 0;
  }, [selectedPreset, customAmount]);

  const paymentReference = useMemo(
    () => dedicationNote.trim() || 'Donation - Kryqi i Kuq Shqiptar',
    [dedicationNote]
  );

  const sponsoredCredits = Math.round(effectiveAmount * 10);
  const sponsoredHours = Math.round((sponsoredCredits / CREDITS_PER_HOUR) * 10) / 10;

  useEffect(() => {
    let cancelled = false;
    const payload = buildBankQrPayload({
      bankName: activeBank.name,
      beneficiary: activeBank.beneficiary,
      swift: activeBank.swift,
      currency: activeAccount.currency,
      iban: activeAccount.iban,
      accountNo: activeAccount.accountNo,
      amountEur: effectiveAmount,
      reference: paymentReference
    });

    QRCode.toDataURL(payload, {
      width: 220,
      margin: 1,
      color: { dark: '#0f172a', light: '#ffffff' }
    })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl('');
      });

    return () => {
      cancelled = true;
    };
  }, [activeBank, activeAccount, effectiveAmount, paymentReference]);

  useEffect(() => {
    if (!completedReceipt?.bankIban || !completedReceipt.bankSwift) {
      setReceiptQrDataUrl('');
      return;
    }

    let cancelled = false;
    const payload = buildBankQrPayload({
      bankName: completedReceipt.bankName || 'Raiffeisen Bank',
      beneficiary: 'Kryqi i Kuq Shqiptar',
      swift: completedReceipt.bankSwift,
      currency: completedReceipt.bankCurrency || 'EUR',
      iban: completedReceipt.bankIban,
      accountNo: completedReceipt.bankAccountNo || '',
      amountEur: completedReceipt.amountUsd,
      reference: `${completedReceipt.receiptNumber} - ${completedReceipt.dedicationNote || 'Kryqi i Kuq Shqiptar'}`
    });

    QRCode.toDataURL(payload, {
      width: 200,
      margin: 1,
      color: { dark: '#0f172a', light: '#ffffff' }
    })
      .then((url) => {
        if (!cancelled) setReceiptQrDataUrl(url);
      })
      .catch(() => {
        if (!cancelled) setReceiptQrDataUrl('');
      });

    return () => {
      cancelled = true;
    };
  }, [completedReceipt]);

  const copyValue = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(key);
    setTimeout(() => {
      setCopiedField((prev) => (prev === key ? null : prev));
    }, 2000);
  };

  const handleSelectBank = (bankId: BankId) => {
    setSelectedBankId(bankId);
    const targetBank = RED_CROSS_BANKS.find((b) => b.id === bankId);
    if (targetBank && !targetBank.accounts.some((a) => a.currency === selectedCurrency)) {
      setSelectedCurrency('EUR');
    }
  };

  const handleCopyAllDetails = () => {
    const summary = [
      `Beneficiary: ${activeBank.beneficiary}`,
      `Bank: ${activeBank.name}`,
      `Currency: ${activeAccount.currency}`,
      `Account Number: ${activeAccount.accountNo}`,
      `IBAN: ${activeAccount.iban}`,
      `SWIFT / BIC: ${activeBank.swift}`,
      effectiveAmount >= 1 && activeAccount.currency === 'EUR' ? `Amount: EUR ${effectiveAmount.toFixed(2)}` : '',
      `Reference: ${paymentReference}`
    ]
      .filter(Boolean)
      .join('\n');
    copyValue('all-details', summary);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setEmailNotice('');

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
    let emailedReceipt = false;

    try {
      if (cleanEmail && emailReceipt) {
        const savedSmtpUser = localStorage.getItem('giveback_smtp_user') || '';
        const savedSmtpPass = localStorage.getItem('giveback_smtp_pass') || '';

        try {
          const res = await fetch('/api/donation', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              donorName: cleanName,
              donorEmail: cleanEmail,
              amountUsd: effectiveAmount,
              frequency,
              cause,
              method: 'bank-transfer',
              bankName: activeBank.name,
              bankCurrency: activeAccount.currency,
              bankIban: activeAccount.iban,
              bankAccountNo: activeAccount.accountNo,
              bankSwift: activeBank.swift,
              receiptNumber,
              dedicationNote: dedicationNote.trim(),
              emailDonor: emailReceipt,
              smtpUser: savedSmtpUser,
              smtpPass: savedSmtpPass
            })
          });

          const raw = await res.text();
          let data: any = {};
          try {
            data = raw ? JSON.parse(raw) : {};
          } catch {
            data = {};
          }

          if (res.ok && data.success) {
            emailedReceipt = Boolean(data.donorEmailed);
            if (data.donorEmailed) {
              setEmailNotice(`A receipt email was sent to ${cleanEmail}.`);
            }
          }
        } catch {
          // Email dispatch failure should not block recording the direct IBAN donation
        }
      }

      const record: DonationRecord = {
        id: `don-${Date.now()}`,
        receiptNumber,
        userId: user?.id,
        donorName: cleanName,
        donorEmail: cleanEmail,
        isAnonymous,
        amountUsd: effectiveAmount,
        frequency,
        cause,
        method: 'bank-transfer',
        bankName: activeBank.name,
        bankCurrency: activeAccount.currency,
        bankIban: activeAccount.iban,
        bankAccountNo: activeAccount.accountNo,
        bankSwift: activeBank.swift,
        dedicationNote: dedicationNote.trim() || undefined,
        createdAt: new Date().toISOString(),
        emailedReceipt
      };

      const nextDonations = [record, ...donations];
      setDonations(nextDonations);
      localStorage.setItem(DONATIONS_KEY, JSON.stringify(nextDonations));
      setCompletedReceipt(record);

      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      setError('Something went wrong saving your donation. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetDonations = () => {
    setDonations([]);
    localStorage.setItem(DONATIONS_KEY, '[]');
    setCompletedReceipt(null);
    setError('');
    setEmailNotice('');
  };

  const handleCopyReceipt = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedReceipt(true);
    setTimeout(() => setCopiedReceipt(false), 2000);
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
            Keep GiveBack™ 100% free for nonprofits and neighbors while supporting Albanian Red Cross relief efforts.
          </p>
        </div>
      </div>

      {/* €2,000 Fundraising Goal Progress Bar */}
      <section
        aria-label="Albanian Red Cross Fundraising Goal"
        className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-7 space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-200 p-1.5 flex items-center justify-center shrink-0">
              <img
                src="/logos/albanian-red-cross.svg"
                alt="Albanian Red Cross"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-700">
                <Target className="w-3.5 h-3.5" />
                <span>Goal: €2,000</span>
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                Albanian Red Cross Fundraising Goal
              </h2>
              <p className="text-xs text-slate-500">
                Every donation brings our community closer to our €2,000 humanitarian relief target.
              </p>
            </div>
          </div>

          <div className="sm:text-right shrink-0">
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              €{formatEuro(totalRaisedEur)}{' '}
              <span className="text-sm font-semibold text-slate-400">/ €2,000</span>
            </div>
            <div className="text-xs font-bold text-emerald-700">
              {displayPct}% •{' '}
              {remainingEur > 0
                ? `€${formatEuro(remainingEur)} remaining to reach goal`
                : 'Goal Reached!'}
            </div>
          </div>
        </div>

        <div
          role="progressbar"
          aria-valuenow={Math.round(progressPct)}
          aria-valuemin={0}
          aria-valuemax={100}
          className="w-full h-3.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200/80"
        >
          <div
            className="h-full bg-gradient-to-r from-rose-600 via-rose-500 to-emerald-500 rounded-full transition-all duration-700 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 font-medium">
          <span>{`€${formatEuro(totalRaisedEur)} raised of €2,000 goal`}</span>
          <span>
            {donations.length === 1
              ? '1 contribution recorded'
              : `${donations.length} contributions recorded`}
          </span>
        </div>
      </section>

      {/* Main Content: Transfer Slip View or Donation Form */}
      {completedReceipt ? (
        <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-10 space-y-6">
          <div className="text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto ring-8 ring-emerald-50">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-1.5">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Thank You for Your Generosity!
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                €{completedReceipt.amountUsd.toFixed(2)} — {completedReceipt.cause}
              </p>
              <p className="text-xs text-slate-500 max-w-lg mx-auto">
                Use the official Albanian Red Cross bank details below in your mobile banking app or bank branch to complete your transfer.
              </p>
              {emailNotice && (
                <p className="text-xs text-emerald-700 font-medium pt-1">{emailNotice}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
            {/* Official Bank Transfer Slip */}
            <div className="md:col-span-8 p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <span className="font-bold text-slate-700 uppercase tracking-wider text-[11px] inline-flex items-center gap-1.5">
                  <Landmark className="w-3.5 h-3.5 text-rose-600" />
                  <span>Official Bank Transfer Slip</span>
                </span>
                <span className="font-mono font-bold text-blue-700">
                  {completedReceipt.receiptNumber}
                </span>
              </div>

              {completedReceipt.bankIban && (
                <div className="p-3 rounded-xl bg-white border border-slate-200 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      IBAN ({completedReceipt.bankCurrency || 'EUR'})
                    </span>
                    <button
                      type="button"
                      onClick={() => copyValue('receipt-iban', completedReceipt.bankIban || '')}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-[11px] font-bold transition"
                    >
                      {copiedField === 'receipt-iban' ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" />
                          <span>IBAN Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy IBAN</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="font-mono text-sm font-extrabold text-slate-900 tracking-wide break-all">
                    {formatIbanGroups(completedReceipt.bankIban)}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[10px] uppercase font-bold text-slate-400">Beneficiary</div>
                    <div className="font-bold text-slate-900">Kryqi i Kuq Shqiptar</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyValue('receipt-beneficiary', 'Kryqi i Kuq Shqiptar')}
                    className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 transition"
                    title="Copy"
                  >
                    {copiedField === 'receipt-beneficiary' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                <div className="p-2.5 rounded-xl bg-white border border-slate-200">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Bank</div>
                  <div className="font-bold text-slate-900">
                    {completedReceipt.bankName || 'Raiffeisen Bank'} ({completedReceipt.bankCurrency || 'EUR'})
                  </div>
                </div>

                {completedReceipt.bankAccountNo && (
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[10px] uppercase font-bold text-slate-400">Account Number</div>
                      <div className="font-mono font-bold text-slate-900">{completedReceipt.bankAccountNo}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyValue('receipt-acct', completedReceipt.bankAccountNo || '')}
                      className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 transition"
                      title="Copy"
                    >
                      {copiedField === 'receipt-acct' ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                )}

                {completedReceipt.bankSwift && (
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[10px] uppercase font-bold text-slate-400">SWIFT / BIC Code</div>
                      <div className="font-mono font-bold text-slate-900">{completedReceipt.bankSwift}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyValue('receipt-swift', completedReceipt.bankSwift || '')}
                      className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 transition"
                      title="Copy"
                    >
                      {copiedField === 'receipt-swift' ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                )}
              </div>

              <div className="pt-2 border-t border-slate-200 space-y-1.5">
                <div className="flex justify-between gap-3">
                  <span className="text-slate-500 shrink-0">Donor</span>
                  <strong className="text-slate-900 text-right">{completedReceipt.donorName}</strong>
                </div>
                {completedReceipt.donorEmail && (
                  <div className="flex justify-between gap-3">
                    <span className="text-slate-500 shrink-0">Email</span>
                    <strong className="text-slate-900 text-right break-all">{completedReceipt.donorEmail}</strong>
                  </div>
                )}
                <div className="flex justify-between gap-3">
                  <span className="text-slate-500 shrink-0">Amount</span>
                  <strong className="text-emerald-700 text-right">
                    €{completedReceipt.amountUsd.toFixed(2)}{' '}
                    {completedReceipt.frequency === 'monthly' ? '/ month' : '(One-time)'}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Date</span>
                  <strong className="text-slate-900">
                    {new Date(completedReceipt.createdAt).toLocaleString()}
                  </strong>
                </div>
                {completedReceipt.dedicationNote && (
                  <div className="pt-1.5 border-t border-slate-200 italic text-slate-600">
                    "{completedReceipt.dedicationNote}"
                  </div>
                )}
              </div>
            </div>

            {/* Receipt QR Column */}
            <div className="md:col-span-4 p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col items-center justify-center text-center space-y-3">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                <QrCode className="w-3.5 h-3.5 text-blue-600" />
                <span>Scan with Mobile Banking</span>
              </div>
              {receiptQrDataUrl && (
                <div className="p-2.5 bg-white rounded-2xl border border-slate-200 shadow-xs">
                  <img
                    src={receiptQrDataUrl}
                    alt="Albanian Red Cross Transfer QR Code"
                    className="w-36 h-36 object-contain"
                  />
                </div>
              )}
              <p className="text-[11px] text-slate-500 leading-snug">
                {(completedReceipt.bankCurrency || 'EUR') === 'EUR'
                  ? 'SEPA EUR QR pre-fills IBAN, SWIFT & amount'
                  : 'QR contains official IBAN & SWIFT details'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => handleCopyReceipt(completedReceipt.receiptNumber)}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 transition"
            >
              {copiedReceipt ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span>{copiedReceipt ? 'Receipt ID Copied' : 'Copy Receipt ID'}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold inline-flex items-center gap-1.5 transition shadow-sm"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setCompletedReceipt(null);
                setDedicationNote('');
                setError('');
              }}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition shadow-sm"
            >
              Make Another Donation
            </button>
          </div>
        </div>
      ) : (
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

            {/* 3. Beneficiary Charity (Albanian Red Cross Only) */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                3. Beneficiary Organization
              </label>
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 p-1 flex items-center justify-center shrink-0">
                    <img
                      src="/logos/albanian-red-cross.svg"
                      alt="Albanian Red Cross"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">{ALBANIAN_RED_CROSS.name}</div>
                    <div className="text-[11px] text-slate-500">{ALBANIAN_RED_CROSS.focus}</div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Verified Partner</span>
                </span>
              </div>
            </div>

            {/* 4. Official Bank Transfer (IBAN) — Raiffeisen & Credins */}
            <div className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                  4. Official Bank Transfer (IBAN)
                </label>
                <p className="text-xs text-slate-500 mt-1">
                  Transfer 100% directly to Kryqi i Kuq Shqiptar via Raiffeisen Bank or Credins Bank.
                </p>
              </div>

              {/* Bank Picker */}
              <div className="space-y-1.5">
                <div className="text-[11px] font-semibold text-slate-500">Select Bank</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {RED_CROSS_BANKS.map((bank) => {
                    const active = bank.id === activeBank.id;
                    return (
                      <button
                        key={bank.id}
                        type="button"
                        onClick={() => handleSelectBank(bank.id)}
                        className={`p-3 rounded-2xl border text-left flex items-center gap-3 transition ${
                          active
                            ? 'bg-blue-50/70 border-blue-600 shadow-xs ring-1 ring-blue-600/20'
                            : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
                        }`}
                      >
                        <div
                          className={`w-9 h-9 rounded-xl font-extrabold text-xs flex items-center justify-center shrink-0 ${bank.badgeBg}`}
                        >
                          {bank.badgeText}
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-slate-900">{bank.name}</div>
                          <div className="text-[11px] font-mono text-slate-500 truncate">
                            SWIFT: {bank.swift}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Currency Selector */}
              <div className="space-y-1.5">
                <div className="text-[11px] font-semibold text-slate-500">Account Currency</div>
                <div className="flex flex-wrap gap-2">
                  {activeBank.accounts.map((acct) => {
                    const active = acct.currency === activeAccount.currency;
                    return (
                      <button
                        key={acct.currency}
                        type="button"
                        onClick={() => setSelectedCurrency(acct.currency)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold border transition ${
                          active
                            ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                            : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        {acct.currency}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* IBAN Details + Live QR Box */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                <div className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      IBAN ({activeAccount.currency})
                    </span>
                    <button
                      type="button"
                      onClick={() => copyValue('iban', activeAccount.iban)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-[11px] font-bold transition"
                    >
                      {copiedField === 'iban' ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="font-mono text-sm sm:text-base font-extrabold text-slate-900 tracking-wide break-all">
                    {formatIbanGroups(activeAccount.iban)}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-[10px] uppercase font-bold text-slate-400">Beneficiary</div>
                        <div className="font-bold text-slate-900 truncate">{activeBank.beneficiary}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyValue('beneficiary', activeBank.beneficiary)}
                        className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 shrink-0 transition"
                        title={t('Copy')}
                      >
                        {copiedField === 'beneficiary' ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>

                    <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-[10px] uppercase font-bold text-slate-400">Account Number</div>
                        <div className="font-mono font-bold text-slate-900">{activeAccount.accountNo}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyValue('account', activeAccount.accountNo)}
                        className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 shrink-0 transition"
                        title={t('Copy')}
                      >
                        {copiedField === 'account' ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>

                    <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-[10px] uppercase font-bold text-slate-400">SWIFT / BIC Code</div>
                        <div className="font-mono font-bold text-slate-900">{activeBank.swift}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyValue('swift', activeBank.swift)}
                        className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 shrink-0 transition"
                        title={t('Copy')}
                      >
                        {copiedField === 'swift' ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>

                    <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-[10px] uppercase font-bold text-slate-400">Payment Reference</div>
                        <div className="font-semibold text-slate-900 truncate">{paymentReference}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyValue('reference', paymentReference)}
                        className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 shrink-0 transition"
                        title={t('Copy')}
                      >
                        {copiedField === 'reference' ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Mobile Banking QR Code */}
                  <div className="md:col-span-4 p-3 rounded-2xl bg-white border border-slate-200 flex flex-col items-center text-center space-y-2">
                    <div className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      <QrCode className="w-3.5 h-3.5 text-blue-600" />
                      <span>Scan with Mobile Banking</span>
                    </div>
                    {qrDataUrl && (
                      <img
                        src={qrDataUrl}
                        alt={`${activeBank.name} ${activeAccount.currency} QR Code`}
                        className="w-28 h-28 object-contain"
                      />
                    )}
                    <p className="text-[10px] text-slate-500 leading-tight">
                      {activeAccount.currency === 'EUR'
                        ? 'SEPA EUR QR pre-fills IBAN, SWIFT & amount'
                        : 'QR contains official IBAN & SWIFT details'}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleCopyAllDetails}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold transition"
                  >
                    {copiedField === 'all-details' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>All Details Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy All Details</span>
                      </>
                    )}
                  </button>

                  <a
                    href={RED_CROSS_DONATE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800 hover:underline transition"
                  >
                    <span>Verify official accounts on kksh.org.al</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* 5. Donor Details (Optional) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                  5. Your Information (Optional)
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
                  placeholder="e.g. In support of Albanian Red Cross volunteers"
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
                  <span>Recording Donation...</span>
                </>
              ) : (
                <>
                  <Heart className="w-4 h-4" />
                  <span>
                    {`Donate €${effectiveAmount > 0 ? effectiveAmount.toFixed(2) : '0'}${
                      frequency === 'monthly' ? ' / mo' : ''
                    }`}
                  </span>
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
                  <strong className="text-white">{cause}</strong>
                </p>
                <p className="text-[11px] text-emerald-300 mt-1 font-semibold">
                  {activeBank.name} • {activeAccount.currency}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/10 border border-white/15 space-y-2 text-xs">
                <div className="font-bold text-white">What Your Gift Makes Possible</div>
                <ul className="space-y-1.5 text-slate-200">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Directly supports Albanian Red Cross humanitarian operations</span>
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
      )}

      <button
        type="button"
        onClick={handleResetDonations}
        title={t('Reset Donations')}
        className="fixed bottom-4 left-4 z-30 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/95 hover:bg-rose-50 text-slate-500 hover:text-rose-700 border border-slate-200 hover:border-rose-200 shadow-sm backdrop-blur-sm text-[11px] font-semibold transition"
      >
        <RotateCcw className="w-3 h-3" />
        <span>Reset Donations</span>
      </button>
    </div>
  );
};
