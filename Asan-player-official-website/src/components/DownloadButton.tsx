import React from 'react';
import { Download, AlertCircle } from 'lucide-react';
import { isValidApkUrl } from '../config/appConfig';
import { usePlatform } from '../context/PlatformContext';
import type { PublicRelease } from '../types/platform';

interface DownloadButtonProps {
  release?: PublicRelease | null;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const DownloadButton: React.FC<DownloadButtonProps> = ({
  release,
  size = 'md',
  className = '',
}) => {
  const { t, data } = usePlatform();
  const activeRelease = release ?? data.latestRelease ?? null;
  const apkUrl = activeRelease?.apkUrl || '';
  const valid = isValidApkUrl(apkUrl);

  const sizeClasses =
    size === 'sm'
      ? 'px-3.5 py-2 text-xs gap-1.5'
      : size === 'lg'
        ? 'px-7 py-3.5 text-base gap-2.5'
        : 'px-5 py-2.5 text-sm gap-2';

  if (!valid || !activeRelease) {
    return (
      <button
        type="button"
        disabled
        className={`inline-flex items-center justify-center font-semibold rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] opacity-70 cursor-not-allowed ${sizeClasses} ${className}`}
      >
        <AlertCircle className="w-4 h-4 shrink-0" />
        <span>{t.common.downloadUnavailable}</span>
      </button>
    );
  }

  return (
    <a
      href={apkUrl}
      target="_blank"
      rel="noopener noreferrer"
      download={activeRelease.apkFileName || 'AsanPlayer.apk'}
      className={`inline-flex items-center justify-center font-semibold rounded-xl bg-[#D7A96B] hover:bg-[#E4B97E] text-[#1C1A19] shadow-lg shadow-[#D7A96B]/15 transition-colors cursor-pointer ${sizeClasses} ${className}`}
    >
      <Download className="w-4 h-4 shrink-0" />
      <span>{t.common.downloadForAndroid}</span>
    </a>
  );
};
