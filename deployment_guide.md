# Deployment Guide

This project is a static Next.js site hosted on **Firebase Hosting** (`app/`, `components/`, `lib/`, `public/`).

Because of the network environment (SSL interception on the work laptop) the helper scripts wrap `firebase` with TLS workarounds. On a normal network you can call the firebase CLI directly.

---

## 🚀 Standard workflow

### 1. Code & test locally
```bash
npm run dev
```
Visit `http://localhost:3000`.

### 2. Commit & push
```bash
git add .
git commit -m "Describe your changes"
git push
```

### 3. Deploy

**Site (after editing anything under `app/`, `components/`, `lib/`, `public/`):**
```bash
./deploy.sh
```
This script enables system TLS certs (fixes Google Fonts builds), relaxes strict SSL (fixes Firebase CLI), runs `next build` (static export), then deploys to Firebase Hosting.

On a normal network you can also just run:
```bash
firebase deploy --only hosting
```


---

## 🔗 Links
- **Live site**: <https://jinwoong-shin-portfolio.web.app>
- **GitHub**: <https://github.com/w0-0n9/jinwoong-shin-portfolio>
- **Firebase console**: <https://console.firebase.google.com/project/jinwoong-shin-portfolio/overview>

---

## 🛠 Troubleshooting

**Error: `SELF_SIGNED_CERT_IN_CHAIN`** (work-network SSL interception)
- Use `./deploy.sh` instead of bare `firebase` commands.
- Or run `npm config set strict-ssl false` in the same shell first.

**Error: `Missing permissions ... iam.serviceAccounts.ActAs ...`**
- The active gcloud / firebase login is not the project owner.
- Switch with `firebase logout && firebase login` (use `jinwoong7116@gmail.com`), or grant the active account the **Service Account User** role in GCP IAM.

**Error: GitHub push rejected (large files)**
- `.firebase/` is gitignored, but if it slipped in: `git rm -r --cached .firebase/` and recommit.
