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
