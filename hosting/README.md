# Hosting files that live outside the build

- `root.htaccess`: the `.htaccess` in the document root of codergallery.com (and of staging,
  timely-blueviolet-caterpillar-27.hostingersite.com). The build lives in `/web` there; these rules map
  every path into it the way `public/.htaccess` works at the root in production, and pass `/blog/` to WordPress.
- `ui.codergallery.com.htaccess`: replaces the old components site at cutover, 301-redirecting everything
  to `codergallery.com/components/<slug>`.

## Production (live since 2026-12-13)

codergallery.com is a website on the Hostinger Business plan (order 1009955486, user u419879140):
`public_html/.htaccess` = `root.htaccess`, `public_html/web` = Git deploy of branch `deploy`,
`public_html/blog` = WordPress (theme from `wordpress/theme`). Adding the website made Hostinger point
`@` (ALIAS) and `www` (CNAME) at its CDN; mail records (MX, SPF, DKIM, DMARC) were not touched.
DNS before the move: `@ A 185.158.133.1` (Lovable), `www CNAME codergallery.com.`

Release: `sh scripts/deploy.sh`, then Hostinger "Deploy website Git repository" (branch `deploy`,
directory `web`) for codergallery.com and for staging, then `/blog/?cg_theme_sync=<token>` on each
if the theme changed. The sync tokens are only on the servers.

Old blog (full-linen-ram-81.hostingersite.com): its `.htaccess` 301-redirects every URL to the same path
under codergallery.com/blog/ (wp-admin still works). Delete the "CoderGallery move" block to undo.

## Full-page template previews

Each entry in the Templates category of `src/registry/meta.json` has a unique
`previewProject`. The gallery opens `https://<previewProject>.vercel.app/`
in a new tab. The detail page passes changed brand, theme and accent values
in the URL. The template uses the window for scrolling.

Run `npm run build:previews` to bundle the current JSX and CSS for each template.
Publish the contents of the corresponding `dist-previews/<previewProject>/`
folder as a static production deployment in the Codergallery Vercel team.
The previews are deployed independently of the Hostinger gallery build.
After changing a template, redeploy that preview. For a new template, verify
the public project domain in a signed-out browser before releasing its link.

### Template thumbnails

The homepage and component cards share `src/assets/templates/<slug>.webp`.
After rebuilding previews, capture the top of the corresponding standalone preview
at 1368 × 900 with default settings and reduced motion. Wait for fonts and visible
photos to load. Save the WebP under the registry slug, then run `npm run build`
and `node scripts/check-gallery.mjs` to verify the images. Vite gives changed
thumbnails fresh URLs for browsers with cached images.
