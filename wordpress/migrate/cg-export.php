<?php
/**
 * One-time exporter for moving the CoderGallery blog (wordpress/migrate/README.md).
 * Upload to the OLD site's wp-content/mu-plugins/. GET /?cg_export=<token> returns posts, pages,
 * categories, tags and attachments as JSON (raw block content, same slugs and dates), then this file deletes itself.
 */
if (!defined('ABSPATH')) exit;
const CG_EXPORT_TOKEN = '__TOKEN__';

add_action('init', function () {
  if (!isset($_GET['cg_export']) || !hash_equals(CG_EXPORT_TOKEN, (string) $_GET['cg_export'])) return;
  $terms = function ($tax) {
    return array_map(fn($t) => ['id' => $t->term_id, 'name' => $t->name, 'slug' => $t->slug, 'description' => $t->description, 'parent' => $t->parent],
      get_terms(['taxonomy' => $tax, 'hide_empty' => false]));
  };
  $posts = get_posts(['post_type' => ['post', 'page'], 'post_status' => ['publish', 'draft', 'future', 'private', 'pending'], 'numberposts' => -1, 'orderby' => 'ID', 'order' => 'ASC']);
  $out = [
    'source' => home_url(),
    'options' => ['blogname' => get_option('blogname'), 'blogdescription' => get_option('blogdescription'), 'permalink_structure' => get_option('permalink_structure'), 'timezone_string' => get_option('timezone_string'), 'gmt_offset' => get_option('gmt_offset')],
    'categories' => $terms('category'),
    'tags' => $terms('post_tag'),
    'attachments' => array_map(fn($a) => ['id' => $a->ID, 'url' => wp_get_attachment_url($a->ID), 'title' => $a->post_title, 'parent' => $a->post_parent, 'date' => $a->post_date, 'alt' => get_post_meta($a->ID, '_wp_attachment_image_alt', true)],
      get_posts(['post_type' => 'attachment', 'post_status' => 'inherit', 'numberposts' => -1])),
    'posts' => array_map(fn($p) => [
      'id' => $p->ID, 'type' => $p->post_type, 'status' => $p->post_status, 'slug' => $p->post_name, 'title' => $p->post_title,
      'content' => $p->post_content, 'excerpt' => $p->post_excerpt,
      'date' => $p->post_date, 'date_gmt' => $p->post_date_gmt, 'modified' => $p->post_modified, 'modified_gmt' => $p->post_modified_gmt,
      'comment_status' => $p->comment_status, 'menu_order' => $p->menu_order,
      'categories' => wp_get_post_categories($p->ID, ['fields' => 'slugs']), 'tags' => wp_get_post_tags($p->ID, ['fields' => 'slugs']),
      'thumbnail' => (int) get_post_thumbnail_id($p->ID),
    ], $posts),
  ];
  @unlink(__FILE__); // one use only
  nocache_headers();
  wp_send_json($out);
});
