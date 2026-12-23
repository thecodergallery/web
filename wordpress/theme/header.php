<!doctype html>
<html <?php language_attributes(); ?> class="dark">
<head>
  <meta charset="<?php bloginfo('charset'); ?>" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#08080a" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <script>document.documentElement.classList.add('js');(function(){try{var t=localStorage.getItem('cg-theme');document.documentElement.classList.toggle('dark',t!=='light')}catch(e){}})();</script>
  <?php wp_head(); ?>
</head>
<body <?php body_class('cg-home'); ?>>
<?php wp_body_open(); ?>
<a href="#content" class="skip-link">Skip to content</a>
<?php
$cg_nav = [['Components', '/components'], ['Templates', '/components/templates'], ['Playground', '/playground'], ['Learn', '/learn'], ['Blog', '/blog/']];
$cg_ig = 'https://instagram.com/codergallery';
$cg_gh = 'thecodergallery/web';
?>
<header class="gallery-header">
  <nav class="gallery-width gallery-nav" aria-label="Main">
    <?php get_template_part('parts/logo'); ?>
    <div class="gallery-links" data-slide>
      <?php foreach ($cg_nav as [$label, $href]) : ?>
        <a href="<?php echo esc_attr($href); ?>"<?php echo $label === 'Blog' ? ' aria-current="page"' : ''; ?>><?php echo esc_html($label); ?></a>
      <?php endforeach; ?>
    </div>
    <div class="nav-tools">
      <a href="https://github.com/<?php echo esc_attr($cg_gh); ?>" target="_blank" rel="noreferrer" data-gh-stars="<?php echo esc_attr($cg_gh); ?>" class="nav-star inline-flex h-9 items-center gap-2 text-[14px] font-medium" aria-label="Star CoderGallery on GitHub"><svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg> <b class="font-medium" data-gh-count>Star</b></a>
      <button type="button" data-theme-toggle class="nav-icon" aria-label="Switch colour theme">
        <svg class="icon-sun" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2m-7.07-14.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
        <svg class="icon-moon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
      </button>
      <button type="button" data-menu-toggle class="nav-icon nav-menu" aria-label="Open menu" aria-expanded="false" aria-controls="cg-menu">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M4 5h16M4 12h16M4 19h16"/></svg>
      </button>
    </div>
    <div id="cg-menu" class="mobile-links" hidden>
      <?php foreach ($cg_nav as [$label, $href]) : ?>
        <a href="<?php echo esc_attr($href); ?>"><?php echo esc_html($label); ?></a>
      <?php endforeach; ?>
      <a href="/ai">Use with AI</a>
      <a href="<?php echo esc_url($cg_ig); ?>" target="_blank" rel="noreferrer">Follow @codergallery</a>
    </div>
  </nav>
</header>
<main id="content">
