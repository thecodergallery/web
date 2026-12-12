<?php
/**
 * Keeps the CoderGallery blog theme in sync with the web repo.
 * Lives in the blog's wp-content/mu-plugins/. GET /blog/?cg_theme_sync=<token> downloads the theme
 * built by scripts/deploy.sh (latest commit of the deploy branch, wp-theme/codergallery.zip) and replaces wp-content/themes/codergallery.
 * It only ever installs that one file from that one URL; the token just stops strangers from triggering it.
 */
if (!defined('ABSPATH')) exit;
const CG_SYNC_TOKEN = '__TOKEN__';
const CG_THEME_REPO = 'thecodergallery/web';

add_action('init', function () {
  if (!isset($_GET['cg_theme_sync']) || !hash_equals(CG_SYNC_TOKEN, (string) $_GET['cg_theme_sync'])) return;
  nocache_headers();
  require_once ABSPATH . 'wp-admin/includes/file.php';
  WP_Filesystem();
  // Pin the latest deploy commit: the raw branch URL is cached by GitHub's CDN for a few minutes.
  $sha = wp_remote_retrieve_body(wp_remote_get('https://api.github.com/repos/' . CG_THEME_REPO . '/commits/deploy', ['timeout' => 20, 'headers' => ['Accept' => 'application/vnd.github.sha']]));
  if (!preg_match('/^[0-9a-f]{40}$/', $sha)) $sha = 'deploy';
  $tmp = download_url('https://raw.githubusercontent.com/' . CG_THEME_REPO . "/$sha/wp-theme/codergallery.zip", 60);
  if (is_wp_error($tmp)) wp_send_json(['ok' => false, 'error' => $tmp->get_error_message()], 502);
  $stage = WP_CONTENT_DIR . '/upgrade/cg-theme-' . wp_generate_password(8, false);
  $r = unzip_file($tmp, $stage);
  @unlink($tmp);
  if (is_wp_error($r) || !file_exists("$stage/style.css")) wp_send_json(['ok' => false, 'error' => is_wp_error($r) ? $r->get_error_message() : 'zip has no style.css'], 500);
  global $wp_filesystem;
  $dest = get_theme_root() . '/codergallery';
  $old = $dest . '-old';
  if (file_exists($dest)) rename($dest, $old);
  if (!rename($stage, $dest)) { if (file_exists($old)) rename($old, $dest); wp_send_json(['ok' => false, 'error' => 'could not move theme'], 500); }
  if (file_exists($old)) $wp_filesystem->delete($old, true);
  if (isset($_GET['activate']) && get_stylesheet() !== 'codergallery') switch_theme('codergallery');
  $theme = wp_get_theme('codergallery');
  wp_send_json(['ok' => true, 'from' => $sha, 'version' => $theme->get('Version'), 'active' => get_stylesheet() === 'codergallery']);
});
