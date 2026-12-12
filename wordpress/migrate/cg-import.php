<?php
/**
 * One-time importer for moving the CoderGallery blog (wordpress/migrate/README.md).
 * Upload to the NEW site's wp-content/mu-plugins/ after the theme. GET /?cg_import=<token> pulls the
 * export from the old site, recreates categories, tags, media and posts with the same slugs and dates,
 * rewrites old URLs, sets /%postname%/ permalinks, activates the CoderGallery theme, then deletes itself.
 */
if (!defined('ABSPATH')) exit;
const CG_IMPORT_TOKEN = '__TOKEN__';
const CG_IMPORT_SOURCE = '__SOURCE__'; // e.g. https://old-site.example/?cg_export=<token>

add_action('init', function () {
  if (!isset($_GET['cg_import']) || !hash_equals(CG_IMPORT_TOKEN, (string) $_GET['cg_import'])) return;
  nocache_headers();
  if (get_option('cg_import_done')) wp_send_json(['ok' => false, 'error' => 'already imported'], 409);
  @set_time_limit(300);
  require_once ABSPATH . 'wp-admin/includes/file.php';
  require_once ABSPATH . 'wp-admin/includes/media.php';
  require_once ABSPATH . 'wp-admin/includes/image.php';

  $res = wp_remote_get(CG_IMPORT_SOURCE, ['timeout' => 60]);
  if (is_wp_error($res) || wp_remote_retrieve_response_code($res) !== 200) wp_send_json(['ok' => false, 'error' => 'export fetch failed', 'detail' => is_wp_error($res) ? $res->get_error_message() : wp_remote_retrieve_response_code($res)], 502);
  $data = json_decode(wp_remote_retrieve_body($res), true);
  if (!is_array($data) || empty($data['posts'])) wp_send_json(['ok' => false, 'error' => 'bad export'], 502);

  $log = [];
  // Hostinger installs WordPress with http:// addresses; the site is served over https.
  foreach (['home', 'siteurl'] as $opt) update_option($opt, set_url_scheme(get_option($opt), 'https'));
  $old = untrailingslashit($data['source']);
  $new = untrailingslashit(home_url());

  // Remove the starter content of a fresh install
  foreach (get_posts(['post_type' => ['post', 'page'], 'post_status' => 'any', 'numberposts' => -1]) as $p) wp_delete_post($p->ID, true);

  // Terms
  foreach ([['category', $data['categories']], ['post_tag', $data['tags']]] as [$tax, $list]) {
    foreach ($list as $t) {
      $ex = get_term_by('slug', $t['slug'], $tax);
      if ($ex) { wp_update_term($ex->term_id, $tax, ['name' => $t['name'], 'description' => $t['description']]); continue; }
      wp_insert_term($t['name'], $tax, ['slug' => $t['slug'], 'description' => $t['description']]);
    }
  }

  // Media: same files, new URLs
  $urlMap = [];
  $attMap = [];
  foreach ($data['attachments'] as $a) {
    $tmp = download_url($a['url'], 60);
    if (is_wp_error($tmp)) { $log[] = 'media failed: ' . $a['url']; continue; }
    $id = media_handle_sideload(['name' => basename(parse_url($a['url'], PHP_URL_PATH)), 'tmp_name' => $tmp], 0, $a['title'], ['post_date' => $a['date']]);
    if (is_wp_error($id)) { @unlink($tmp); $log[] = 'media failed: ' . $a['url']; continue; }
    if ($a['alt']) update_post_meta($id, '_wp_attachment_image_alt', $a['alt']);
    $attMap[$a['id']] = $id;
    $urlMap[$a['url']] = wp_get_attachment_url($id);
  }

  // Posts and pages
  $postMap = [];
  foreach ($data['posts'] as $p) {
    $content = strtr($p['content'], $urlMap);
    $content = str_replace([$old . '/', $old], [$new . '/', $new], $content);
    $id = wp_insert_post(wp_slash([
      'post_type' => $p['type'], 'post_status' => $p['status'], 'post_name' => $p['slug'], 'post_title' => $p['title'],
      'post_content' => $content, 'post_excerpt' => $p['excerpt'],
      'post_date' => $p['date'], 'post_date_gmt' => $p['date_gmt'], 'comment_status' => $p['comment_status'], 'menu_order' => $p['menu_order'],
      'post_author' => 1,
    ]), true);
    if (is_wp_error($id)) { $log[] = 'post failed: ' . $p['slug'] . ' ' . $id->get_error_message(); continue; }
    $postMap[$p['id']] = $id;
    if ($p['type'] === 'post') {
      wp_set_post_categories($id, array_values(array_filter(array_map(function ($s) { $t = get_term_by('slug', $s, 'category'); return $t ? $t->term_id : 0; }, $p['categories']))));
      wp_set_post_tags($id, $p['tags']);
    }
    if ($p['thumbnail'] && isset($attMap[$p['thumbnail']])) set_post_thumbnail($id, $attMap[$p['thumbnail']]);
    global $wpdb; // keep the original "last modified" dates
    $wpdb->update($wpdb->posts, ['post_modified' => $p['modified'], 'post_modified_gmt' => $p['modified_gmt']], ['ID' => $id]);
    $slug = get_post_field('post_name', $id);
    if ($slug !== $p['slug']) $log[] = "slug changed: {$p['slug']} -> $slug";
  }
  foreach ($attMap as $oldId => $newId) {
    $parent = null;
    foreach ($data['attachments'] as $a) if ($a['id'] === $oldId && $a['parent'] && isset($postMap[$a['parent']])) $parent = $postMap[$a['parent']];
    if ($parent) wp_update_post(['ID' => $newId, 'post_parent' => $parent]);
  }

  // Settings
  update_option('blogname', 'CoderGallery Blog');
  update_option('blogdescription', 'Practical articles on React, Next.js, JavaScript and AI coding tools.');
  if (!empty($data['options']['timezone_string'])) update_option('timezone_string', $data['options']['timezone_string']);
  update_option('permalink_structure', '/%postname%/');
  update_option('default_comment_status', 'closed');
  update_option('show_on_front', 'posts');
  if (wp_get_theme('codergallery')->exists()) switch_theme('codergallery'); else $log[] = 'theme codergallery not found';
  flush_rewrite_rules(true);
  update_option('cg_import_done', gmdate('c'));

  @unlink(__FILE__);
  wp_send_json(['ok' => true, 'posts' => count($postMap), 'media' => count($attMap), 'theme' => get_stylesheet(), 'home' => home_url(), 'links' => array_map('get_permalink', array_values($postMap)), 'log' => $log]);
});
