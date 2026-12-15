# MARKER BUILDERS & DEVELOPERS PVT LTD — secure Pages deployment

Production domain: https://markerbuilders.com/

## 1. Replace repository files
Back up the existing repository. Use this complete source ZIP, preserving all folders at repository root. Remove obsolete `dream-nest/admin`, `dream-nest/about`, `developer`, `admin/projects`, `projects/view` and unused editor scripts if present in the old repository. Prefer a private GitHub repository and disable the separate GitHub Pages deployment. Never commit secrets, customer records or database exports. GitHub history retains previously committed content; rotate any credentials that were ever exposed.

## 2. Cloudflare Pages (not Workers)
Create application → Continue to Pages → Import an existing Git repository.
- Framework preset: None
- Branch: main
- Build command: `node build.mjs`
- Build output directory: `dist`
- Root directory: repository root (blank)
- Disable preview deployments or protect them with Cloudflare Access; never attach the production database to public previews.

The build copies only static site files to dist. The functions folder stays at the repository root and is built separately by Pages. Do not use `.` as the production build output or dashboard drag-and-drop. Node runs in Cloudflare's build environment; no local installation or VPS is needed.

## 3. D1 database
Create a D1 database or reuse the existing MARKER database. For a new database, open the SQL console and execute `schema.sql`. For an existing database, back it up, then run `security-migration.sql` to add the session table and indexes without deleting existing records. Confirm the other tables from schema.sql exist. Bind the database to the Pages production environment with variable name `DB`.

## 4. Secrets
In Pages Settings → Variables and Secrets (Production), add encrypted secrets `ADMIN_PASSWORD` (unique, random, at least 16 characters) and `SESSION_SECRET` (independent random secret, at least 32 characters). Do not use example passwords or commit secret values. Redeploy after configuration. Restrict access to Cloudflare and GitHub accounts, enable MFA, and consider Cloudflare Access for admin routes and authenticated API endpoints, without blocking public enquiry/visit endpoints. Configure bot protection/rate limiting for public submissions, monitoring, and a retention/deletion policy for customer enquiries.

## 5. Verify before launch
- Add markerbuilders.com as the custom domain, enable HTTPS, and configure a primary-host redirect. Restrict preview deployments and disable GitHub Pages.
- Open /admin/ and log in; submit a test callback on /enquiry/ and verify it appears. Check analytics and update an enquiry status. Sign out, then check /api/dashboard returns 401 without a session. Check /schema.sql and /functions/api/ do not serve source files. Verify /about/index.html#founder, gallery and projects pages.
- The admin panel displays private data only after authenticated API requests. Its login HTML and client JS are intentionally downloadable; there are no embedded credentials or enquiry records. Do not publish CSV exports.
- Projects and gallery are maintained as static website files in this version. The obsolete developer editor was removed because the uploaded API does not support it. No existing D1 records are deleted by this update.
- Verify public indexing headers, sitemap and Google Search Console after domain launch. Technical SEO does not guarantee rankings.

Local build: `node build.mjs`. Static preview only: serve dist with a local HTTP server. Use Cloudflare Pages with D1 and secrets for real enquiries/admin functionality.
