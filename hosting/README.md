# Hosting files that live outside the build

- `root.htaccess`: the `.htaccess` in the document root of codergallery.com (and of staging,
  timely-blueviolet-caterpillar-27.hostingersite.com). The build lives in `/web` there; these rules map
  every path into it the way `public/.htaccess` works at the root in production, and pass `/blog/` to WordPress.
- `ui.codergallery.com.htaccess`: replaces the old components site at cutover, 301-redirecting everything
  to `codergallery.com/components/<slug>`.
