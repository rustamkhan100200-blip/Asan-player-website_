# Asan Player Official Website

Static official website for **Asan Player**, built with React, TypeScript, Vite, and Tailwind CSS using the Warm Cinema design system and English, Dari (RTL), and Pashto (RTL) localization.

## Zero-Backend Static Architecture
- No database, no backend server, and no API keys required.
- All app metadata, releases, version numbers, APK sizes, release dates, release notes, features, FAQs, and the Google Drive APK download URL live in `src/config/app-config.json`.
- Update `src/config/app-config.json` on GitHub to publish release updates automatically on Render Static Sites.

## Commands
```bash
npm install
npm run dev      # Start local Vite development server
npm run lint     # Run TypeScript type check
npm run build    # Build production static bundle into dist/
npm run preview  # Preview production build
```

See [DEPLOYMENT.md](DEPLOYMENT.md) for Render Static Site deployment instructions.
