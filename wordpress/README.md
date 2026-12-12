# Blog (WordPress at /blog)

The blog is a normal WordPress install in the `blog/` folder of the site, next to the static React build.
The root `.htaccess` (public/.htaccess) passes `/blog/*` straight to WordPress; WordPress's own
`blog/.htaccess` handles the rest. Post URLs are `/blog/<slug>/` (permalinks `/%postname%/`), the same
slugs as the old blog, so the old `codergallery.com/blog/<slug>` links keep working (WordPress adds the slash).

## Theme

`wordpress/theme` is a small classic theme that uses the site's own design system:

- `npm run build:theme` → `dist-theme/codergallery/` and `dist-theme/codergallery.zip`
- CSS is the site's Tailwind config + `src/index.css`, purged against the theme files (~35 KB)
- The footer is rendered from the React `SiteFooter` at build time (`parts/footer.html`), so it never drifts
- The header is PHP (`header.php`) mirroring `SiteNav`. If you change the nav, change both.

### Updating the theme on the server

`scripts/deploy.sh` puts `wp-theme/codergallery.zip` on the `deploy` branch. The blog has a
must-use plugin, `wp-content/mu-plugins/cg-theme-sync.php` (`wordpress/migrate/cg-theme-sync.php` with a
token filled in), that installs that zip:

    https://<site>/blog/?cg_theme_sync=<token>            # update the theme
    https://<site>/blog/?cg_theme_sync=<token>&activate=1 # update and activate

The token is only on the server (not in git).

## Moving the posts (one time)

`wordpress/migrate/cg-export.php` and `cg-import.php` copy posts, pages, categories, tags and media from
one WordPress to another with the same slugs, dates and raw block content, rewrite old URLs, set
`/%postname%/` permalinks and activate the theme. Both delete themselves after one run.

1. Install WordPress in `blog/` of the target site (hPanel or the Hostinger API, directory `blog`).
2. Upload `cg-theme-sync.php` to the new blog's `wp-content/mu-plugins/`, open `?cg_theme_sync=<token>`.
3. Upload `cg-export.php` (token filled in) to the old blog's `wp-content/mu-plugins/`.
4. Upload `cg-import.php` (same token, `CG_IMPORT_SOURCE` = old blog URL + `?cg_export=<token>`) to the new blog.
5. Open `https://<site>/blog/?cg_import=<token>`. It returns JSON with the new post URLs.

6. Replace `blog/.htaccess` with `wordpress/blog.htaccess`. Hostinger's installer adds
   `ExpiresDefault "access plus 1 weeks"`, which makes browsers keep blog pages and API answers for a week.

Rehearsed on staging (timely-blueviolet-caterpillar-27.hostingersite.com/blog) on 2026-12-13: 5 posts,
2 draft pages and 1 PDF moved, all slugs unchanged.
