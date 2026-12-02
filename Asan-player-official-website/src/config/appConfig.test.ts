import test from 'node:test';
import assert from 'node:assert/strict';
import {
  APP_CONFIG,
  APK_RELEASES,
  LATEST_RELEASE,
  getDownloadAction,
  isValidApkUrl,
  normalizeGoogleDriveUrl,
  WHATSAPP_SUPPORT_NUMBER,
  WHATSAPP_SUPPORT_URL,
  APK_DOWNLOAD_URL,
  BRAND_LOGO_TRANSPARENT,
  BRAND_LOGO_BADGE,
} from './appConfig';

const EXPECTED_APK_URL =
  'https://drive.google.com/uc?export=download&id=1OL0JXl4WIzzigDDqfVuTTwi-v69b87K2';

test('appConfig provides accurate metadata from static JSON configuration', () => {
  assert.equal(APP_CONFIG.name, 'Asan Player');
  assert.equal(APP_CONFIG.tagline, 'Play. Translate. Learn. Create. Organize.');
  assert.equal(APP_CONFIG.apkSize, '~21.4 MB');
  assert.equal(APP_CONFIG.contactEmail, 'asanplayer@gmail.com');
  assert.ok(BRAND_LOGO_TRANSPARENT.startsWith('/assets/aistudio/'));
  assert.ok(BRAND_LOGO_BADGE.startsWith('/assets/aistudio/'));
  assert.ok(APK_RELEASES.length >= 1);
  assert.equal(LATEST_RELEASE.downloadUrl, EXPECTED_APK_URL);
});

test('isValidApkUrl disables download until a valid HTTP/HTTPS URL is configured', () => {
  assert.equal(isValidApkUrl(''), false);
  assert.equal(isValidApkUrl('   '), false);
  assert.equal(isValidApkUrl('#'), false);
  assert.equal(isValidApkUrl('not-a-url'), false);
  assert.equal(isValidApkUrl('javascript:alert(1)'), false);
  assert.equal(isValidApkUrl('https://placeholder.example/apk'), false);
  assert.equal(isValidApkUrl(EXPECTED_APK_URL), true);
});

test('normalizeGoogleDriveUrl converts Google Drive share URLs to direct download URLs', () => {
  assert.equal(
    normalizeGoogleDriveUrl(
      'https://drive.google.com/file/d/1OL0JXl4WIzzigDDqfVuTTwi-v69b87K2/view?usp=sharing'
    ),
    EXPECTED_APK_URL
  );
  assert.equal(
    normalizeGoogleDriveUrl(
      'https://drive.google.com/open?id=1OL0JXl4WIzzigDDqfVuTTwi-v69b87K2'
    ),
    EXPECTED_APK_URL
  );
});

test('WhatsApp customer support configuration is correct', () => {
  assert.equal(WHATSAPP_SUPPORT_NUMBER, '93789534644');
  assert.ok(WHATSAPP_SUPPORT_URL.startsWith('https://wa.me/93789534644'));
  assert.ok(WHATSAPP_SUPPORT_URL.includes('Asan%20Player'));
  assert.equal(APP_CONFIG.whatsappNumber, '93789534644');
  assert.equal(APP_CONFIG.whatsappUrl, WHATSAPP_SUPPORT_URL);
});

test('getDownloadAction returns unavailable state when APK_DOWNLOAD_URL is empty or invalid', () => {
  const emptyAction = getDownloadAction('');
  assert.equal(emptyAction.isAvailable, false);
  assert.equal(emptyAction.url, '');

  const invalidAction = getDownloadAction('invalid-url');
  assert.equal(invalidAction.isAvailable, false);
  assert.equal(invalidAction.url, '');
});

test('getDownloadAction returns direct download url when a valid URL is supplied', () => {
  const testUrl = 'https://downloads.asanplayer.app/asan-player-latest.apk';
  const action = getDownloadAction(testUrl);
  assert.equal(action.isAvailable, true);
  assert.equal(action.url, testUrl);
});

test('APK_DOWNLOAD_URL points directly to the configured Google Drive APK URL', () => {
  assert.equal(APK_DOWNLOAD_URL, EXPECTED_APK_URL);
  const action = getDownloadAction();
  assert.equal(action.isAvailable, true);
  assert.equal(action.url, EXPECTED_APK_URL);
});
