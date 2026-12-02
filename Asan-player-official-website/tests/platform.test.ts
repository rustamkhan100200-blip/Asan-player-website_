import assert from 'node:assert/strict';
import {
  APK_DOWNLOAD_URL,
  getStaticPlatformData,
  isValidApkUrl,
  normalizeGoogleDriveUrl,
} from '../src/config/appConfig.ts';

function runTests() {
  const data = getStaticPlatformData();

  assert.ok(data.releases.length >= 1, 'At least one release must be configured');
  assert.ok(data.latestRelease, 'latestRelease must be present');
  assert.equal(
    data.latestRelease.apkUrl,
    'https://drive.google.com/uc?export=download&id=1OL0JXl4WIzzigDDqfVuTTwi-v69b87K2'
  );
  assert.equal(isValidApkUrl(APK_DOWNLOAD_URL), true);
  assert.equal(
    normalizeGoogleDriveUrl('https://drive.google.com/file/d/ABC123xyz/view?usp=sharing'),
    'https://drive.google.com/uc?export=download&id=ABC123xyz'
  );

  assert.ok(data.features.length >= 10, 'Features catalog must be populated');
  assert.ok(data.faqs.length >= 4, 'FAQs must be populated');
  assert.ok(data.settings.headline_en && data.settings.headline_fa && data.settings.headline_ps);

  console.log('All static platform checks passed.');
}

runTests();
