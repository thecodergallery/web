<?php
/**
 * CoderGallery blog theme: a light classic theme that matches codergallery.com.
 * Built from the web repo (wordpress/theme) by scripts/build-wp-theme.mjs. Edit the sources there, not on the server.
 */

if (!defined('ABSPATH')) exit;

add_action('after_setup_theme', function () {
  add_theme_support('title-tag');
  add_theme_support('post-thumbnails');
  add_theme_support('html5', ['search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script']);
  add_theme_support('responsive-embeds');
});

add_action('wp_enqueue_scripts', function () {
  $dir = get_stylesheet_directory();
  $uri = get_stylesheet_directory_uri();
  wp_enqueue_style('codergallery', $uri . '/style.css', [], filemtime($dir . '/style.css'));
  wp_enqueue_script('codergallery', $uri . '/theme.js', [], filemtime($dir . '/theme.js'), ['strategy' => 'defer', 'in_footer' => true]);
  // The theme styles post content itself; skip WordPress's block and global styles.
  foreach (['wp-block-library', 'wp-block-library-theme', 'global-styles', 'classic-theme-styles', 'core-block-supports'] as $h) {
    wp_dequeue_style($h);
    wp_deregister_style($h);
  }
}, 100);

// Lighter <head>
remove_action('wp_head', 'print_emoji_detection_script', 7);
remove_action('wp_print_styles', 'print_emoji_styles');
remove_action('wp_head', 'wp_generator');
remove_action('wp_head', 'wlwmanifest_link');
remove_action('wp_head', 'rsd_link');
remove_action('wp_head', 'wp_shortlink_wp_head');
add_filter('should_load_separate_core_block_assets', '__return_true');
add_filter('wp_img_tag_add_auto_sizes', '__return_false');

/** One-line description for meta tags. */
function cg_description() {
  if (is_singular()) {
    $post = get_queried_object();
    $text = has_excerpt($post) ? get_the_excerpt($post) : wp_strip_all_tags(strip_shortcodes($post->post_content));
    // Remove inline <style> leftovers and collapse whitespace
    $text = trim(preg_replace('/\s+/', ' ', preg_replace('/[^{}]*\{[^}]*\}/', ' ', $text)));
    return wp_html_excerpt($text, 155, '…');
  }
  if (is_category()) return wp_strip_all_tags(category_description()) ?: sprintf('Posts about %s on the CoderGallery blog.', single_cat_title('', false));
  return 'Practical articles on React, Next.js, JavaScript and AI coding tools from CoderGallery (@codergallery).';
}

add_action('wp_head', function () {
  $desc = esc_attr(cg_description());
  $title = esc_attr(wp_get_document_title());
  $url = esc_url(is_singular() ? get_permalink() : home_url(add_query_arg([], $GLOBALS['wp']->request ? '/' . $GLOBALS['wp']->request . '/' : '/')));
  echo "<meta name=\"description\" content=\"$desc\" />\n";
  echo '<meta property="og:site_name" content="CoderGallery" />' . "\n";
  echo '<meta property="og:type" content="' . (is_singular('post') ? 'article' : 'website') . "\" />\n";
  echo "<meta property=\"og:title\" content=\"$title\" />\n<meta property=\"og:description\" content=\"$desc\" />\n<meta property=\"og:url\" content=\"$url\" />\n";
  echo '<meta name="twitter:card" content="summary" />' . "\n";
  if (!is_singular()) echo "<link rel=\"canonical\" href=\"$url\" />\n"; // WordPress adds it on single posts
  if (is_search() || is_404()) echo '<meta name="robots" content="noindex" />' . "\n";
}, 1);

add_filter('document_title_separator', fn() => '|');
add_filter('document_title_parts', function ($parts) {
  $parts['site'] = 'CoderGallery';
  if (is_home() && !is_paged()) $parts = ['title' => 'Blog: React, Next.js and AI coding articles', 'site' => 'CoderGallery'];
  unset($parts['tagline']);
  return $parts;
});

/** Approximate reading time in minutes. */
function cg_reading_time($post = null) {
  $words = str_word_count(wp_strip_all_tags(get_post_field('post_content', $post)));
  return max(1, (int) round($words / 220));
}

add_filter('excerpt_length', fn() => 28);
add_filter('excerpt_more', fn() => '…');

// Hostinger's default blog/.htaccess caches every response for a week (ExpiresDefault), which would hide
// new posts from returning visitors and from the site's "Latest posts". Pages and API answers revalidate.
$cg_no_cache = function () {
  if (!headers_sent()) header('Cache-Control: no-cache, must-revalidate');
};
add_action('send_headers', $cg_no_cache);
add_filter('rest_pre_serve_request', function ($served) use ($cg_no_cache) {
  $cg_no_cache();
  return $served;
});
