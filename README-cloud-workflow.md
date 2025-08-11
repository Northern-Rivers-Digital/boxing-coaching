# Cloud-only dev workflow (Firebase Hosting + GitHub)

## Steps
1. Create a new GitHub repo (empty).
2. Upload your app files: `index.html`, `Manifest.json`, `service-worker.js`, and the `icons/` folder.
3. Add this `firebase.json` at the repository root.
4. In Firebase Console → Hosting → **Connect to GitHub**.
   - Pick your repo.
   - Framework: **None** (static site)
   - Build command: **(leave blank)**
   - Public directory: **.**
   - Check **Deploy previews for PRs**.
5. Firebase will create two GitHub Actions workflows and deploy a **preview URL** for each PR.
6. Open the preview URL on your phone; use **Add to Home Screen** to test PWA.

## Notes
- If Firebase Auth sign-in fails with domain errors, add the preview domain under **Auth → Settings → Authorized domains**.
- Keep `Manifest.json` and `/service-worker.js` at the web root.
- For SPA routing, all unknown paths rewrite to `/index.html` (handled by this `firebase.json`).

