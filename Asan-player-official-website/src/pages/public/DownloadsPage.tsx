import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, CheckCircle2, Copy, Cpu, ShieldCheck, Smartphone } from 'lucide-react';
import { APP_CONFIG, BRAND_LOGO_MAIN } from '../../config/appConfig';
import { DownloadButton } from '../../components/DownloadButton';
import { usePlatform } from '../../context/PlatformContext';
import { formatLocalizedDate, pickLocalized, pickSetting } from '../../types/platform';

export const DownloadsPage: React.FC = () => {
  const { locale, t, data } = usePlatform();
  const [copiedSha, setCopiedSha] = useState(false);

  const latest = data.latestRelease || null;
  const settings = data.settings || {};

  const copyChecksum = async () => {
    if (!latest?.apkSha256) return;
    try {
      await navigator.clipboard.writeText(latest.apkSha256);
      setCopiedSha(true);
      setTimeout(() => setCopiedSha(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      {/* Header */}
      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D7A96B]">
          Asan Player · Android Distribution
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
          {t.downloads.title}
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          {t.downloads.subtitle}
        </p>
      </div>

      {/* Main Download Card */}
      <div className="rounded-3xl border border-[var(--accent-gold)]/40 bg-[var(--bg-surface)] p-6 sm:p-10 space-y-8 shadow-[var(--surface-shadow)]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={BRAND_LOGO_MAIN}
              alt="Asan Player Android APK"
              referrerPolicy="no-referrer"
              className="w-16 h-16 rounded-2xl object-contain bg-[#1C1A19] p-1 border border-[var(--border-subtle)] shrink-0"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  Asan Player for Android
                </h2>
                <span className="text-xs font-semibold text-[var(--accent-gold)]">
                  ·{' '}
                  {latest?.versionName
                    ? t.common.verifiedRelease
                    : t.common.externalSource}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
                {t.common.noAccountRequired}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <DownloadButton release={latest} size="lg" />
            <Link
              to="/releases"
              className="px-4 py-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-gold)] transition-colors"
            >
              {t.common.viewReleaseHistory}
            </Link>
          </div>
        </div>

        {/* Metadata Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-[var(--border-subtle)]">
          <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4">
            <div className="text-xs text-[var(--text-secondary)]">{t.common.size}</div>
            <div className="text-lg font-bold font-mono text-[var(--text-primary)] mt-1">
              {latest?.apkSizeDisplay || '~21.4 MB'}
            </div>
          </div>

          <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4">
            <div className="text-xs text-[var(--text-secondary)]">{t.common.minAndroid}</div>
            <div className="text-base font-bold text-[var(--text-primary)] mt-1">
              {latest?.minAndroidVersion || 'Android 7.0 (API 24)'}
            </div>
          </div>

          <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4">
            <div className="text-xs text-[var(--text-secondary)]">{t.common.version}</div>
            <div className="text-base font-bold font-mono text-[var(--text-primary)] mt-1">
              {latest?.versionName
                ? latest.versionCode
                  ? `v${latest.versionName} (${latest.versionCode})`
                  : `v${latest.versionName}`
                : t.common.notPublishedYet}
            </div>
          </div>

          <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4">
            <div className="text-xs text-[var(--text-secondary)]">
              {t.common.releaseDate}
            </div>
            <div className="text-base font-bold font-mono tabular-nums text-[var(--accent-gold)] mt-1">
              {latest?.releaseDate
                ? formatLocalizedDate(latest.releaseDate, locale)
                : t.common.directDownloadLabel}
            </div>
          </div>
        </div>

        {/* SHA-256 Checksum (Shown when configured in app-config.json) */}
        {latest?.apkSha256 && (
          <div className="rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#D7A96B]">
                {t.common.sha256}
              </span>
              <button
                type="button"
                onClick={copyChecksum}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D7A96B] hover:underline cursor-pointer"
              >
                {copiedSha ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSha ? t.common.copied : t.common.copy}</span>
              </button>
            </div>
            <code className="block text-xs font-mono text-[var(--text-primary)] break-all">
              {latest.apkSha256}
            </code>
          </div>
        )}

        {/* Release Notes */}
        {latest && pickLocalized(latest.releaseNotes, locale) && (
          <div className="rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-5 space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#D7A96B]">
              Release Notes
            </h3>
            <p className="text-sm text-[var(--text-secondary)] whitespace-pre-line leading-relaxed">
              {pickLocalized(latest.releaseNotes, locale)}
            </p>
          </div>
        )}
      </div>

      {/* Safe Upgrade Banner + Installation Steps */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 rounded-2xl border border-[var(--accent-gold)]/35 bg-[var(--accent-gold-tint)] p-6 space-y-3">
          <div className="flex items-center gap-2 text-[var(--accent-gold)] font-bold text-base">
            <ShieldCheck className="w-5 h-5" />
            <h2>{t.downloads.safeUpgradeTitle}</h2>
          </div>
          <p className="text-sm text-[var(--text-primary)] leading-relaxed">
            {pickSetting(settings, 'install_notes', locale, t.downloads.safeUpgradeBody)}
          </p>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-[var(--accent-gold)]" />
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
              {t.downloads.installStepsTitle}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {t.downloads.steps.map((step, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-2 shadow-[var(--surface-shadow)]"
              >
                <div className="flex items-center gap-2 font-bold text-sm text-[var(--text-primary)]">
                  <CheckCircle2 className="w-4 h-4 text-[var(--accent-gold)] shrink-0" />
                  <span>{step.title}</span>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Static Package Specifications */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4 shadow-[var(--surface-shadow)]">
        <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
          <Cpu className="w-4 h-4 text-[var(--accent-gold)]" />
          <h2>{t.downloads.packageInfoTitle}</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4">
            <div className="text-[var(--text-secondary)]">Package ID</div>
            <div className="font-mono font-semibold text-[var(--text-primary)] mt-1">
              {APP_CONFIG.packageId}
            </div>
          </div>
          <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4">
            <div className="text-[var(--text-secondary)]">Target SDK</div>
            <div className="font-mono font-semibold text-[var(--text-primary)] mt-1">
              {APP_CONFIG.targetAndroid}
            </div>
          </div>
          <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4">
            <div className="text-[var(--text-secondary)]">Supported ABIs</div>
            <div className="font-mono font-semibold text-[var(--text-primary)] mt-1">
              {APP_CONFIG.architectures.join(', ')}
            </div>
          </div>
          <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4">
            <div className="text-[var(--text-secondary)]">File Name</div>
            <div className="font-mono font-semibold text-[var(--text-primary)] mt-1">
              {latest?.apkFileName || APP_CONFIG.apkFileName}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
