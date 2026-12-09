ECAT Study Companion — installable PWA

WHAT'S INCLUDED
- Responsive study dashboard for laptop and mobile
- Daily task checklist and chapter tracker
- Focus timer
- MCQ and mock-test score tracking
- Curated free resource links
- Local data storage and JSON backup/restore
- Basic offline caching after first successful load

IMPORTANT LIMITATIONS
- This package does not include cloud accounts or cross-device synchronization.
  Each device keeps its own browser data. Use Settings > Download backup and
  Import backup to transfer data manually.
- Reminder notifications work while the app is open. Reliable scheduled
  notifications when the app is closed require a push-notification service/backend.
- The app must be served from an HTTPS website (or localhost) to install as a PWA.
  Opening index.html directly as a file is fine for a quick preview, but install
  and offline PWA features require HTTPS hosting.
- Check the latest official UET ECAT syllabus and pattern; sample chapters are
  starter topics and may need updating for the next test.

QUICK HOSTING OPTION
1. Create a free GitHub account at https://github.com/
2. Create a new public repository, e.g. ecat-study-companion.
3. Upload all files and folders from this package (index.html, manifest,
   sw.js, icons, README).
4. In repository Settings > Pages, choose Deploy from a branch, select main
   and / (root), then Save.
5. Wait for GitHub Pages to publish the HTTPS site.
6. Open the published website on your laptop and mobile.

INSTALL
- Android Chrome: open the hosted site, tap the browser menu, choose
  "Install app" or "Add to Home screen".
- iPhone Safari: open the hosted site, tap Share, then "Add to Home Screen".
- Windows Chrome/Edge: open the hosted site and use the Install icon in the
  address bar, or browser menu > Install app.

DATA
Data is stored locally in each browser. Back up regularly from Settings.
