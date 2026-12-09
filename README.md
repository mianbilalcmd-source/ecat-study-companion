# ECAT Study Companion Pro

Responsive installable PWA for Android + Windows with:
- Daily planner, chapter checklist, focus timer, mock score and MCQ tracking
- Small starter interactive MCQ quiz bank with explanations (not a full official question bank)
- Curated free learning links
- Supabase email/password account and private per-user cloud sync
- Realtime updates to other signed-in devices
- Secure server-side AI tutor endpoint (Netlify Function)
- PWA install and basic offline shell caching

## Before deploying
1. Create a Supabase project.
2. In Supabase > SQL Editor, run all of `supabase/setup.sql`.
3. In Supabase > Project Settings / API, copy the Project URL and publishable (or anon) key.
4. Put them in `config.js`. The publishable/anon key is meant for browser use only with RLS. Never use the `service_role` key in config.js.
5. In Supabase Auth settings, set the Site URL to your eventual Netlify site URL and add that URL to allowed redirect URLs. For email/password sign-in, confirm the email if confirmation is enabled.
6. Deploy this folder to Netlify (instructions below).
7. In Netlify > Project configuration > Environment variables, add `OPENAI_API_KEY` with your own OpenAI API key. Keep it secret; never put it in config.js or GitHub. Redeploy after adding it.

## Deploy using GitHub + Netlify
1. Create a GitHub account and a new repository.
2. Upload all files/folders in this package to the repository root.
3. Create a Netlify account and choose Add new project > Import an existing project.
4. Connect GitHub and select this repository.
5. Build settings: publish directory `.`; functions directory is configured in netlify.toml. No build command is needed.
6. Deploy. Netlify gives you an HTTPS URL.
7. Add the site URL to Supabase Auth URL configuration.
8. Add `OPENAI_API_KEY` in Netlify environment variables and trigger a redeploy.

## Install on devices
- Android: open the HTTPS site in Chrome > menu > Install app (or Add to Home screen).
- Windows: open the HTTPS site in Edge/Chrome > Install icon in address bar or browser menu > Install app.
Sign in using the same email/password on both devices.

## Important notes
- Each account's study data is stored in one JSON snapshot row protected by Supabase Row Level Security. Do not disable RLS.
- When first signing in on a device that already has local progress, the app uploads that local progress to the cloud. If you already have important cloud progress, download a backup first and avoid overwriting it with an older local copy.
- The simple sync implementation is designed for one person using two devices, not simultaneous edits to the same task from both devices at once. Refresh/open the app after edits if needed.
- The AI tutor requires an OpenAI API key and usage may be billed separately. Set spending limits in your API provider account.
- Browser reminders are best-effort while the app is open. Reliable notifications when the app is fully closed require a push service, service-worker push subscription, and server-side scheduler; this starter does not claim that capability.
- Offline mode caches the app shell; cloud sync and AI tutoring require internet.
- Starter chapter list and resource links are not a substitute for the latest official UET ECAT syllabus/pattern. Verify announcements at https://ecat.uet.edu.pk/.
