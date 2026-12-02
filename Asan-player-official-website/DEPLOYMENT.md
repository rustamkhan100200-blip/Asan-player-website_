# Asan Player Official Website — Static Deployment Guide (Render Static Site)

## 1. Architecture Overview
This website is a **100% static React + Vite + Tailwind CSS application** with **zero databases, zero backend servers, zero API keys, and zero paid services**:
- **Routes**: `/`, `/features`, `/video-player`, `/music-player`, `/ai-subtitles`, `/learning-tools`, `/media-studio`, `/privacy-security`, `/screenshots`, `/downloads`, `/releases`, `/faq`, `/support`, `/privacy`, `/terms`
- **Languages & Themes**: English (LTR), Dari (RTL), and Pashto (RTL) with Warm Cinema Dark and Light modes.
- **Configuration**: All public app metadata, version numbers, APK file size, release dates, release notes, features, FAQs, and the Google Drive APK download link are stored in [`src/config/app-config.json`](src/config/app-config.json).

---

## 2. Updating App Details & APK Releases via GitHub
To publish a new version or update any public text without a database:
1. Open `src/config/app-config.json` in GitHub (or locally).
2. Update the latest entry in `"releases"` (or prepend a new release object at index `0`):
   - `"versionName"`: e.g. `"2.1.0"`
   - `"versionCode"`: e.g. `21`
   - `"releaseDate"`: e.g. `"2026-12-02"`
   - `"apkSizeDisplay"`: e.g. `"22.5 MB"`
   - `"apkSha256"`: optional SHA-256 hex checksum
   - `"downloadUrl"`: Google Drive direct download or share link (e.g. `https://drive.google.com/uc?export=download&id=...` or `https://drive.google.com/file/d/.../view`)
   - `"releaseNotes"`: `{ "en": "...", "fa": "...", "ps": "..." }`
3. Commit and push to your GitHub branch. Render Static Site automatically rebuilds and publishes the changes.

---

## 3. Free Static Hosting Settings on Render
Create a **Static Site** in the Render Dashboard connected to your GitHub repository using these exact settings:

| Setting | Value |
|---|---|
| **Service Type** | `Static Site` |
| **Build Command** | `npm install && npm run build` |
| **Publish Directory** | `dist` |
| **Environment Variables** | *(None required)* |

### SPA Client-Side Routing Rewrite (Required for Direct Links / Refresh)
Because this is a single-page application using `BrowserRouter`, add a Rewrite rule in Render (**Redirects/Rewrites**):
- **Source**: `/*`
- **Destination**: `/index.html`
- **Action**: `Rewrite`

*(Note: `public/_redirects` and `public/_headers` are also included in `dist/` automatically during `vite build`.)*

---

## 4. Local Development & Build Commands
```bash
npm install
npm run dev      # Local Vite dev server
npm run lint     # TypeScript check (tsc --noEmit)
npm run build    # Production static build -> dist/
npm run preview  # Preview dist/ locally on port 3000
```
