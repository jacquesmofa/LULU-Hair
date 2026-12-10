# Publishing Lulu Hair (owner steps)

Each step is done once. You type passwords only into your hosting panel and GitHub yourself, never in chat.

## 0. Free preview (already set up)
Every push to `main` also publishes a preview at **https://jacquesmofa.github.io/LULU-Hair/** (hidden from Google). Share it with Lulu Hair for approval before the domain exists.

## 1. Buy the domain
Buy it at your usual place (HostGator, Hostinger, Namecheap...). Then tell the studio the exact name: it goes in `src/content/seo.json` (site.url), `scripts/cms-registry.mjs` and `public/api/oauth-common.php`.

## 2. Add the domain to the hosting (cPanel example: HostGator / HostPapa)
1. cPanel → **Domains** → **Create A New Domain** → type the domain → untick "Share document root" → Document Root = the domain name → **Submit**.
2. cPanel → **SSL/TLS Status** → tick the domain → **Run AutoSSL** (the padlock, https).
3. If the domain was bought separately: in the domain's DNS, point the `@` and `www` A records at the hosting server's IP (cPanel → General Information → Shared IP Address).

(Hostinger: hPanel → Websites → Add website → Empty website, then Files → File Manager shows the `public_html` folder of that site.)

## 3. An FTP account that opens in the site folder
1. cPanel → **FTP Accounts** → **Add FTP Account**.
2. Log In: `deploy-luluhair` · Domain: the domain · Password: **Password Generator**, copy it somewhere safe.
3. Directory: the same folder as the Document Root (e.g. `luluhair.ca`). Quota: Unlimited. **Create FTP Account**.
4. Copy the full login shown in the list (e.g. `deploy-luluhair@luluhair.ca`).

## 4. Give GitHub the FTP details (secrets)
1. github.com/jacquesmofa/LULU-Hair → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**, three times:
   - `FTP_SERVER` = the FTP host (HostGator: `gator3095.hostgator.com`; Hostinger: the "FTP IP" shown in hPanel → Files → FTP Accounts)
   - `FTP_USERNAME` = the full login from step 3
   - `FTP_PASSWORD` = the password from step 3
2. Same page → **Variables** tab → **New repository variable**: `SITE_URL` = `https://` + the domain.
3. **Actions** tab → "Build and Deploy" → **Run workflow**. Green tick = published; the summary shows the address it checked.

## 5. Forms that arrive in the inbox (free)
1. Go to **web3forms.com** → enter `lucresstientcheu0@gmail.com` → **Create Access Key** → the key arrives in that inbox.
2. Open the editor (below) → **Salon details…** → **Forms → Web3Forms key** → paste → **Save**. Until then, forms open the visitor's own email app with the message ready.

## 6. Editing the site
- **Pages CMS** (invited editors need no technical knowledge): app.pagescms.org → sign in with GitHub → choose `LULU-Hair`. Invite editors by email from **Settings → Collaborators**.
- **Sveltia**: https://(domain)/admin/ → **Sign In Using Access Token** (a fine-grained GitHub token for this repository, Contents: Read and write).
- Every save republishes the site in about 2 minutes. A save that breaks a page fails the build and the live site stays as it was.

## 7. When the real site is live
GitHub → Settings → **Pages** → **Unpublish site** (the preview is no longer needed).
