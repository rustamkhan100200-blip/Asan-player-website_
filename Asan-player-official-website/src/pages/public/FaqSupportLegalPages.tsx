import React, { useState } from 'react';
import { ChevronDown, Mail, MessageCircle, ShieldCheck, FileText } from 'lucide-react';
import { WHATSAPP_SUPPORT_URL } from '../../config/appConfig';
import { usePlatform } from '../../context/PlatformContext';
import { pickLocalized, pickSetting } from '../../types/platform';

export const FaqPage: React.FC = () => {
  const { locale, t, data } = usePlatform();
  const [openId, setOpenId] = useState<number | null>(null);
  const faqs = data?.faqs || [];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold)]">
          Asan Player · Help Center
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
          {t.home.faqTitle}
        </h1>
      </div>

      <div className="space-y-3">
        {faqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--surface-shadow)] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                className="w-full px-6 py-4 flex items-center justify-between gap-4 text-start font-semibold text-sm sm:text-base text-[var(--text-primary)] cursor-pointer hover:bg-[var(--bg-elevated)]/60 transition-colors"
              >
                <span>{pickLocalized(faq.question, locale)}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[var(--accent-gold)] shrink-0 transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-6 pb-5 pt-3 border-t border-[var(--border-subtle)] text-sm text-[var(--text-secondary)] leading-relaxed">
                  {pickLocalized(faq.answer, locale)}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const SupportPage: React.FC = () => {
  const { t, data } = usePlatform();
  const supportEmail = data?.settings?.support_email || 'asanplayer@gmail.com';
  const supportWhatsapp = data?.settings?.support_whatsapp || '93789534644';
  const whatsappHref =
    supportWhatsapp === '93789534644'
      ? WHATSAPP_SUPPORT_URL
      : `https://wa.me/${supportWhatsapp.replace(/[^0-9]/g, '')}`;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <div className="space-y-2 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold)]">
          Asan Player · Direct Support
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
          {t.nav.support}
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          Need assistance installing the Android APK, reporting a playback issue, or asking about English/Dari/Pashto subtitles? Reach our team directly.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <a
          href={`mailto:${supportEmail}`}
          className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--surface-shadow)] hover:border-[var(--accent-gold)] p-6 space-y-3 transition-colors"
        >
          <div className="w-11 h-11 rounded-xl bg-[var(--accent-gold-tint)] border border-[var(--accent-gold)]/30 text-[var(--accent-gold)] flex items-center justify-center">
            <Mail className="w-5 h-5" />
          </div>
          <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
            Email Support
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Send bug reports, APK upgrade questions, or codec feedback directly to our official inbox.
          </p>
          <div className="text-sm font-mono font-semibold text-[var(--accent-gold)]">{supportEmail}</div>
        </a>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--surface-shadow)] hover:border-[var(--accent-gold)] p-6 space-y-3 transition-colors"
        >
          <div className="w-11 h-11 rounded-xl bg-[var(--accent-gold-tint)] border border-[var(--accent-gold)]/30 text-[var(--accent-gold)] flex items-center justify-center">
            <MessageCircle className="w-5 h-5" />
          </div>
          <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
            WhatsApp Support
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Chat directly with Asan Player support in English, Dari, or Pashto.
          </p>
          <div className="text-sm font-mono font-semibold text-[var(--accent-gold)]">+{supportWhatsapp}</div>
        </a>
      </div>
    </div>
  );
};

export const LegalPage: React.FC<{ mode: 'privacy' | 'terms' }> = ({ mode }) => {
  const { locale, t, data } = usePlatform();
  const settings = data?.settings || {};

  const title = mode === 'privacy' ? t.nav.privacyPolicy : t.nav.termsOfService;
  const content =
    mode === 'privacy'
      ? pickSetting(settings, 'privacy_policy', locale, '')
      : pickSetting(settings, 'terms_of_service', locale, '');

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-xl bg-[var(--accent-gold-tint)] border border-[var(--accent-gold)]/30 text-[var(--accent-gold)] flex items-center justify-center">
          {mode === 'privacy' ? (
            <ShieldCheck className="w-5 h-5" />
          ) : (
            <FileText className="w-5 h-5" />
          )}
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-gold)]">
            Asan Player Official Legal
          </p>
          <h1 className="font-display text-3xl font-bold text-[var(--text-primary)]">{title}</h1>
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--surface-shadow)] p-6 sm:p-8">
        <p className="text-sm sm:text-base text-[var(--text-secondary)] whitespace-pre-line leading-relaxed">
          {content}
        </p>
      </div>
    </div>
  );
};
