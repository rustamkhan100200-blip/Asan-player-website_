import React from 'react';
import { Calendar, ShieldCheck, Package } from 'lucide-react';
import { DownloadButton } from '../../components/DownloadButton';
import { usePlatform } from '../../context/PlatformContext';
import { formatLocalizedDate, pickLocalized } from '../../types/platform';

export const ReleaseHistoryPage: React.FC = () => {
  const { locale, t, data } = usePlatform();
  const releases = data.releases || [];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[var(--accent-gold)]">
          Asan Player · Changelog
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
          {t.nav.releases}
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)]">
          {t.downloads.safeUpgradeBody}
        </p>
      </div>

      <div className="space-y-5">
        {releases.map((rel, idx) => (
          <article
            key={rel.id}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4 shadow-[var(--surface-shadow)]"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Package className="w-4 h-4 text-[var(--accent-gold)]" />
                  <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                    {rel.versionName ? `Asan Player v${rel.versionName}` : 'Asan Player Android APK'}
                  </h2>
                  {idx === 0 && (
                    <span className="text-xs font-semibold text-[var(--accent-gold)]">
                      · Latest
                    </span>
                  )}
                  {rel.mandatory && (
                    <span className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                      · Mandatory Update
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-secondary)] font-mono tabular-nums">
                  <span>{rel.apkSizeDisplay}</span>
                  <span>·</span>
                  <span>{rel.minAndroidVersion}</span>
                  {rel.versionCode && (
                    <>
                      <span>·</span>
                      <span>versionCode: {rel.versionCode}</span>
                    </>
                  )}
                  {rel.releaseDate && (
                    <>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {formatLocalizedDate(rel.releaseDate, locale)}
                      </span>
                    </>
                  )}
                </div>
              </div>

              <DownloadButton release={rel} size="sm" />
            </div>

            {pickLocalized(rel.releaseNotes, locale) && (
              <p className="text-sm text-[var(--text-secondary)] whitespace-pre-line leading-relaxed border-t border-[var(--border-subtle)] pt-4">
                {pickLocalized(rel.releaseNotes, locale)}
              </p>
            )}

            {rel.apkSha256 && (
              <div className="rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-3 text-[11px] font-mono text-[var(--text-secondary)] break-all flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D7A96B] shrink-0 mt-0.5" />
                <span>SHA-256: {rel.apkSha256}</span>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
};
