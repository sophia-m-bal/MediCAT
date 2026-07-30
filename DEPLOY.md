# Deploying MediCAT

MediCAT is a static Vite + React site — `npm run build` produces a `dist/`
folder of plain HTML/CSS/JS that any static host can serve. These steps use
**Vercel** (free, best Vite support). The repo already includes `vercel.json`,
so the host auto-detects everything.

## One-time setup

### 1. Create an empty GitHub repo
- Go to <https://github.com/new>.
- Name it (e.g. `medicat`).
- **Do not** add a README, .gitignore, or license — this repo already has files.
- Click **Create repository**.

### 2. Push your code
From the `medicat-app/` folder (replace the URL with yours):

```bash
git remote add origin https://github.com/<your-username>/medicat.git
git push -u origin main
```

### 3. Deploy on Vercel
- Go to <https://vercel.com> → sign in with GitHub.
- **Add New → Project** → import the `medicat` repo.
- It auto-detects Vite (build `npm run build`, output `dist`). Click **Deploy**.
- ~30s later you get a public URL like `medicat.vercel.app`.

**Every future `git push` to `main` redeploys automatically.**

## Updating the live site

```bash
git add -A
git commit -m "your change"
git push
```

Vercel rebuilds and publishes within a minute.

## Cloud accounts (optional)

The site works publicly right away in **local/guest mode** (accounts live in each
visitor's browser). For real accounts, the admin console's cross-user data, and
cross-device sync, connect Supabase:

1. Complete `SUPABASE_SETUP.md` to get your project URL + anon key.
2. In Vercel: **Project → Settings → Environment Variables**, add:
   ```
   VITE_SUPABASE_URL        = https://your-ref.supabase.co
   VITE_SUPABASE_ANON_KEY   = your-anon-key
   ```
3. **Deployments → Redeploy.**

The anon key is meant to be public in a frontend. Your `.env` is git-ignored, so
keys never enter the repo — you set them in Vercel instead.

## Notes

- **Custom domain:** Vercel → Project → Settings → Domains → add your domain and
  follow the DNS instructions.
- **Other hosts:** Netlify and Cloudflare Pages work identically (import the repo,
  build `npm run build`, publish `dist`). For a no-git one-off, drag the `dist/`
  folder onto <https://app.netlify.com/drop>.
- This `medicat-app/` folder is its own Git repo. The parent `README/` folder is a
  separate, older repo with unrelated files — ignore it; push only this one.
