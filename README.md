# NOVA website

Static site for GitHub Pages: `index.html` (home), `get-a-key.html` (buy page), `support.html` (help).

**Only edit `config.js`**: store link, price, download link, support contact.

After changing `config.js` or `site.js`, also change the `?v=...` after `config.js` and `site.js` at the bottom of `index.html`, `get-a-key.html` and `support.html` (any new value, e.g. today's date). Otherwise visitors' browsers can keep showing the old version for a while.

## Put it online for free (GitHub Pages, no tools needed)

1. Sign in at github.com and create a **new public repository** (e.g. `nova`).
2. Click **Add file → Upload files** and drag in **everything inside this `website` folder**
   (`index.html`, `get-a-key.html`, `support.html`, `style.css`, `site.js`, `config.js`, `favicon.ico`, the `assets` folder).
   Not the folder itself, its contents, so `index.html` sits at the top of the repository. Click **Commit changes**.
3. **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main`, folder `/ (root)` → **Save**.
   After a minute the site is at `https://YOUR-NAME.github.io/nova/`.
4. **Releases → Create a new release** → tag `v1.0.0` → attach `dist\NOVA.exe` → **Publish release**.
   (Repository uploads are limited to 25 MB per file; releases allow up to 2 GB.)
5. In `config.js` set `downloadUrl` to `https://github.com/YOUR-NAME/nova/releases/latest/download/NOVA.exe`,
   plus your store link and support contact, and upload the changed `config.js` again.

For a new version: create a new release with the new `NOVA.exe`. The download button always points at the newest release.

## Never upload

The rest of the NOVA project folder. In particular `keys\` (your signing key and the list of sold keys)
and `server\data\` (account database and server key). The website doesn't need any of it.
