/**
 * Static JSON-backed configuration for Asan Player Official Website.
 * Edit src/config/app-config.json on GitHub to update app details, versions,
 * release notes, file sizes, or the Google Drive APK download URL.
 */
import rawConfig from './app-config.json';
import type {
  LocalizedText,
  PublicBootstrapData,
  PublicFaq,
  PublicFeature,
  PublicRelease,
  PublicScreenshot,
} from '../types/platform';

export interface ApkRelease {
  id: string;
  version: string | null;
  versionCode: number | null;
  releaseDate: string | null;
  apkFileName: string;
  apkSize: string;
  downloadUrl: string;
  sha256: string | null;
  minAndroid: string;
  targetAndroid: string;
  architectures: string[];
  channel: string;
  changelog: string[];
}

interface RawConfigRelease {
  id: number;
  versionName: string | null;
  versionCode: number | null;
  releaseDate: string | null;
  apkFileName: string;
  apkSizeDisplay: string;
  apkSha256: string | null;
  downloadUrl: string;
  minAndroidVersion: string;
  mandatory?: boolean;
  releaseNotes: LocalizedText;
}

interface RawAppConfigJson {
  app: {
    name: string;
    packageId: string;
    logoUrl: string;
    supportEmail: string;
    supportWhatsapp: string;
    minAndroid: string;
    targetAndroid: string;
    architectures: string[];
    headline: LocalizedText;
    tagline: LocalizedText;
    description: LocalizedText;
    announcement: LocalizedText;
    installNotes: LocalizedText;
    privacyPolicy: LocalizedText;
    termsOfService: LocalizedText;
  };
  releases: RawConfigRelease[];
  screenshots: PublicScreenshot[];
  features: PublicFeature[];
  faqs: PublicFaq[];
}

const configJson = rawConfig as RawAppConfigJson;

/**
 * Normalizes Google Drive sharing links (/file/d/<id>/view, /open?id=<id>)
 * into direct HTTPS download links while preserving other valid HTTPS URLs.
 */
export function normalizeGoogleDriveUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.toLowerCase();
    if (host === 'drive.google.com') {
      const fileMatch = parsed.pathname.match(/\/file\/(?:u\/\d+\/)?d\/([a-zA-Z0-9_-]+)/);
      if (fileMatch?.[1]) {
        return `https://drive.google.com/uc?export=download&id=${fileMatch[1]}`;
      }
      const idParam = parsed.searchParams.get('id');
      if (idParam && /^[a-zA-Z0-9_-]+$/.test(idParam) && (parsed.pathname === '/open' || parsed.pathname === '/uc')) {
        return `https://drive.google.com/uc?export=download&id=${idParam}`;
      }
    }
    return trimmed;
  } catch {
    return trimmed;
  }
}

export function isValidApkUrl(url?: string | null): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed === '#' || trimmed.toLowerCase().includes('placeholder')) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    const isHttp = parsed.protocol === 'https:' || parsed.protocol === 'http:';
    return isHttp && parsed.hostname.length > 0 && parsed.hostname.includes('.');
  } catch {
    return false;
  }
}

const primaryRawRelease = configJson.releases[0];

export const APK_DOWNLOAD_URL: string = normalizeGoogleDriveUrl(
  primaryRawRelease?.downloadUrl ||
    'https://drive.google.com/uc?export=download&id=1OL0JXl4WIzzigDDqfVuTTwi-v69b87K2'
);

export const APK_RELEASES: ApkRelease[] = configJson.releases.map((rel) => ({
  id: rel.versionName || `release-${rel.id}`,
  version: rel.versionName,
  versionCode: rel.versionCode,
  releaseDate: rel.releaseDate,
  apkFileName: rel.apkFileName || 'AsanPlayer.apk',
  apkSize: rel.apkSizeDisplay || '~21.4 MB',
  downloadUrl: normalizeGoogleDriveUrl(rel.downloadUrl),
  sha256: rel.apkSha256,
  minAndroid: rel.minAndroidVersion || configJson.app.minAndroid,
  targetAndroid: configJson.app.targetAndroid,
  architectures: configJson.app.architectures,
  channel: 'Android APK',
  changelog: rel.releaseNotes?.en ? [rel.releaseNotes.en] : [],
}));

export const LATEST_RELEASE: ApkRelease = APK_RELEASES[0];

export const BRAND_LOGO_MAIN: string =
  configJson.app.logoUrl || '/assets/aistudio/Glossy_Gold_Ribbon_Play_Icon_1a6b47a7.png';
export const BRAND_LOGO_TRANSPARENT: string = BRAND_LOGO_MAIN;
export const BRAND_LOGO_BADGE: string = BRAND_LOGO_MAIN;

export const WHATSAPP_SUPPORT_NUMBER: string = configJson.app.supportWhatsapp || '93789534644';
export const WHATSAPP_SUPPORT_URL: string = `https://wa.me/${WHATSAPP_SUPPORT_NUMBER.replace(
  /[^0-9]/g,
  ''
)}?text=Hello%2C%20I%20need%20help%20with%20Asan%20Player.%20My%20issue%20is%3A%20`;

export interface AppReleaseInfo {
  name: string;
  headline: string;
  tagline: string;
  releaseKey: string;
  version: string | null;
  versionCode: number | null;
  releaseDate: string | null;
  apkFileName: string;
  apkSize: string;
  minAndroid: string;
  targetAndroid: string;
  architectures: string[];
  sha256: string | null;
  contactEmail: string;
  whatsappNumber: string;
  whatsappUrl: string;
  isComingSoon: boolean;
  packageId: string;
}

export const APP_CONFIG: AppReleaseInfo = {
  name: configJson.app.name,
  headline: configJson.app.headline.en,
  tagline: configJson.app.tagline.en,
  releaseKey: LATEST_RELEASE?.version ?? LATEST_RELEASE?.id ?? 'current',
  version: LATEST_RELEASE?.version ?? null,
  versionCode: LATEST_RELEASE?.versionCode ?? null,
  releaseDate: LATEST_RELEASE?.releaseDate ?? null,
  apkFileName: LATEST_RELEASE?.apkFileName ?? 'AsanPlayer.apk',
  apkSize: LATEST_RELEASE?.apkSize ?? '~21.4 MB',
  minAndroid: LATEST_RELEASE?.minAndroid ?? configJson.app.minAndroid,
  targetAndroid: configJson.app.targetAndroid,
  architectures: configJson.app.architectures,
  sha256: LATEST_RELEASE?.sha256 ?? null,
  contactEmail: configJson.app.supportEmail,
  whatsappNumber: WHATSAPP_SUPPORT_NUMBER,
  whatsappUrl: WHATSAPP_SUPPORT_URL,
  packageId: configJson.app.packageId,
  get isComingSoon(): boolean {
    return !isValidApkUrl(LATEST_RELEASE?.downloadUrl);
  },
};

export function getDownloadAction(customUrl?: string): {
  isAvailable: boolean;
  url: string;
  message: string;
} {
  const candidate = normalizeGoogleDriveUrl(
    customUrl !== undefined ? customUrl : APK_DOWNLOAD_URL
  );
  if (!isValidApkUrl(candidate)) {
    return {
      isAvailable: false,
      url: '',
      message: 'Download unavailable until a valid direct APK URL is configured.',
    };
  }
  return {
    isAvailable: true,
    url: candidate,
    message: 'Direct APK download ready.',
  };
}

export function getStaticPlatformData(): PublicBootstrapData {
  const { app } = configJson;
  const settings: Record<string, string> = {
    headline_en: app.headline.en,
    headline_fa: app.headline.fa,
    headline_ps: app.headline.ps,
    tagline_en: app.tagline.en,
    tagline_fa: app.tagline.fa,
    tagline_ps: app.tagline.ps,
    description_en: app.description.en,
    description_fa: app.description.fa,
    description_ps: app.description.ps,
    announcement_en: app.announcement.en,
    announcement_fa: app.announcement.fa,
    announcement_ps: app.announcement.ps,
    support_email: app.supportEmail,
    support_whatsapp: app.supportWhatsapp,
    install_notes_en: app.installNotes.en,
    install_notes_fa: app.installNotes.fa,
    install_notes_ps: app.installNotes.ps,
    privacy_policy_en: app.privacyPolicy.en,
    privacy_policy_fa: app.privacyPolicy.fa,
    privacy_policy_ps: app.privacyPolicy.ps,
    terms_of_service_en: app.termsOfService.en,
    terms_of_service_fa: app.termsOfService.fa,
    terms_of_service_ps: app.termsOfService.ps,
  };

  const releases: PublicRelease[] = configJson.releases.map((rel) => ({
    id: rel.id,
    versionName: rel.versionName,
    versionCode: rel.versionCode,
    apkSizeDisplay: rel.apkSizeDisplay || '~21.4 MB',
    apkSha256: rel.apkSha256,
    apkUrl: normalizeGoogleDriveUrl(rel.downloadUrl),
    apkFileName: rel.apkFileName || 'AsanPlayer.apk',
    minAndroidVersion: rel.minAndroidVersion || 'Android 7.0 (API 24)',
    releaseDate: rel.releaseDate,
    releaseNotes: rel.releaseNotes,
    mandatory: Boolean(rel.mandatory),
  }));

  return {
    settings,
    latestRelease: releases[0] || null,
    releases,
    features: configJson.features,
    screenshots: configJson.screenshots,
    faqs: configJson.faqs,
  };
}
