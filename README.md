# MARKER Builders & Developers

## Website
The entry file is `index.html`. All page directories and the `assets` folder must remain in the root, keeping relative paths intact. The public site is responsive and installable as a PWA over HTTPS. The admin URL is `/admin/`. Project and gallery editing is at `/developer/`.

### Local and GitHub Pages review
Serve the root folder using START-PREVIEW.bat or Python's HTTP server. Public HTML and static gallery images work without the API. The current GitHub Pages review is read-only; online enquiries and admin authentication require the deployed Cloudflare Pages Functions API. Do not enter genuine customer data in a static preview. Use a separate non-indexable preview or restricted deployment.

### Live enquiries and analytics (Cloudflare Pages + D1)
1. Create a Cloudflare D1 database for MARKER and execute **schema.sql** in its D1 console (or with Wrangler).
2. Deploy the project as a Cloudflare Pages Git-integrated project or via Wrangler (dashboard drag-and-drop alone does not deploy Pages Functions). Keep the **functions/** folder at the project root. Use no build command and publish the root directory; use the root project folder containing **index.html**.
3. In Pages **Settings → Bindings**, create a D1 binding named **DB** pointing to this database. Set this binding in the intended Production and/or Preview environment.
4. Under environment variables/secrets, configure **ADMIN_PASSWORD** (for temporary testing you can use `galaxy`; use a strong unique password before going live) and **SESSION_SECRET** (random string of at least 32 characters; keep it private). Redeploy after configuring.
5. Open the live /enquiry/ page and submit a test enquiry; sign in at /admin/ with your configured password and confirm it appears. Test from a second device to verify cross-device storage.

The live dashboard starts with real zero counts and builds from actual traffic. Visitor totals count distinct first-party browser IDs (not identifiable people); today is measured in Indian Standard Time. Repeated visits count as page views. Browser privacy controls and bot traffic may affect counts. No phone or name is associated with visitor IDs. Production forms report an error rather than a false success if the backend is unavailable.

The database is managed by the hosting account. Limit admin access and set data-retention rules before launch, and configure Cloudflare rate limiting/bot protection for public endpoints as appropriate. Rotate the session secret to invalidate existing sessions.

### Project and imagery notes
The supplied company brochure is reflected throughout the website, including the project snapshot, 2022 award, Dream Nest, ₹25 lakh proposal and advance payment policy. Confirm current project status, availability, statutory approvals and pricing before the live launch. The eight new supplied architectural renderings are displayed on the public site. They are not automatically assigned to named developments because the project-to-image mapping was not provided. The project listings and detail pages use text-only layouts; architecture photographs remain in the general website and gallery. Production canonical URLs, social metadata, robots.txt and sitemap.xml are configured for https://markerbuilders.com/.

### Developer workspace and migration
- `/admin/` continues to manage visitor analytics and incoming callback requests.
- `/developer/` manages projects, specifications, location, description, stage, highlights, updates and public visibility. Access the developer workspace directly by its URL. The former `/admin/projects/` route has been removed. Delete the obsolete `admin/projects/` folder from an existing deployment before uploading this ZIP (merging files alone does not delete it).
- `/developer/gallery/` manages public gallery images: add, replace, rename, recategorize, reorder and delete. The first six images appear on the home page. Image uploads are resized and compressed in the browser before saving. The developer and admin interfaces have separate navigation with no cross-workspace links. They retain the existing shared authentication session; they are not separate permission roles.
- On an existing D1 database, execute `gallery-migration.sql` before deploying; if the original projects table is not present, also execute `project-migration.sql`. On a new database, execute `schema.sql`. The gallery migration seeds eight supplied images only once and does not overwrite later changes or restore deleted images.
- Both the home and Connect with us pages submit name and phone to the same enquiry API and admin dashboard. The contact notice explains how details will be used. The old database columns remain for compatibility with existing records.
- GitHub Pages cannot provide live cross-device edits or receive real customer submissions. Use Cloudflare Pages Functions and D1 for live operation; the existing environment variables and binding are retained.
- The home page embeds an interactive Google map using the office search query and retains the supplied directions link. Internet access and Google Maps availability are required. Confirm the pin after deployment.
- Replace the existing files together when deploying, and remove the obsolete stock image assets if desired. The service worker cache is versioned for this update.


### Production SEO launch checklist
- Use https://markerbuilders.com as the primary hostname. Add the custom domain to Cloudflare Pages; redirect www and other public hostnames to the primary domain (preserving paths and queries). Redirect an old domain only if you control it. Do not publish the same indexable files as an independent GitHub preview; serve a separate preview build with noindex or restrict access.
- Confirm production HTML and HTTP response headers do not contain noindex. Admin, developer, 404 and dynamic query-only project views are intentionally noindex. Noindex is not access control; secure the API and admin with proper authentication.
- Verify a Google Search Console Domain property for markerbuilders.com via DNS TXT. Submit https://markerbuilders.com/sitemap.xml. Inspect the homepage, About, Projects, Gallery and key project URLs.
- Update the verified Google Business Profile website, exact business name, address and telephone; ask real clients for genuine reviews. Confirm the map pin and address.
- Confirm all project status, pricing, registration/approvals and the founder name before publishing. Add helpful, verified project details and original project photography over time; do not add thousands of repetitive keywords or false location pages.
- Run PageSpeed Insights for home/gallery/project pages after deployment, on mobile and desktop. Test form submission, D1, admin analytics, PWA updates, redirects and live indexing. Google ranking and rich result eligibility cannot be guaranteed.
