# Hosting files that live outside the build

- `staging-root.htaccess`: the `.htaccess` in the staging site's document root
  (timely-blueviolet-caterpillar-27.hostingersite.com). The build lives in `/web` there; these rules map
  every path into it the way `public/.htaccess` works at the root in production, and pass `/blog/` to WordPress.
- `ui.codergallery.com.htaccess`: replaces the old components site at cutover, 301-redirecting everything
  to `codergallery.com/components/<slug>`.
