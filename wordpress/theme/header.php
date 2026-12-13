<!doctype html>
<html <?php language_attributes(); ?> class="dark">
<head>
  <meta charset="<?php bloginfo('charset'); ?>" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#0F0F0E" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <script>(function(){try{var t=localStorage.getItem('cg-theme');document.documentElement.classList.toggle('dark',t?t==='dark':true)}catch(e){}})();</script>
  <?php wp_head(); ?>
</head>
<body <?php body_class('cg-home'); ?>>
<?php wp_body_open(); ?>
<a href="#content" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-card focus:px-4 focus:py-2">Skip to content</a>
<div class="site-grain" aria-hidden="true"></div>
<?php
$cg_nav = [['Components', '/components'], ['Learn', '/learn'], ['Playground', '/playground'], ['Blog', '/blog/']];
$cg_ig = 'https://instagram.com/codergallery';
$cg_gh = 'thecodergallery/web';
?>
<header class="fixed inset-x-0 top-3 z-50 px-3 sm:top-4">
  <nav class="glass-nav mx-auto flex h-14 max-w-[1160px] items-center justify-between rounded-full pl-5 pr-2" aria-label="Main">
    <?php get_template_part('parts/logo'); ?>
    <div class="hidden items-center gap-1 md:flex">
      <?php foreach ($cg_nav as [$label, $href]) : $active = $label === 'Blog'; ?>
        <a href="<?php echo esc_attr($href); ?>" class="rounded-full px-3.5 py-2 text-[14.5px] transition <?php echo $active ? 'bg-[color:var(--h-sunk)] text-foreground' : 'text-fg-2 hover:text-foreground'; ?>"<?php echo $active ? ' aria-current="page"' : ''; ?>><?php echo esc_html($label); ?></a>
      <?php endforeach; ?>
    </div>
    <div class="flex items-center gap-1.5">
      <a href="https://github.com/<?php echo esc_attr($cg_gh); ?>" target="_blank" rel="noreferrer" data-gh-stars="<?php echo esc_attr($cg_gh); ?>" class="group inline-flex h-9 items-center gap-2 rounded-full border border-line-subtle px-3 text-[13.5px] font-medium text-fg-2 transition hover:border-line-strong hover:bg-raised hover:text-foreground" aria-label="Star CoderGallery on GitHub">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>
        <span class="h-3.5 w-px bg-[hsl(var(--line-subtle))]" aria-hidden="true"></span>
        <span class="inline-flex items-center gap-1 tabular-nums"><span class="text-fg-3 transition group-hover:text-[#e3b341]"><svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.54L12 17.5l-5.87 3.08 1.12-6.54L2.5 9.41l6.56-.95L12 2.5z"/></svg></span><span data-gh-count>Star</span></span>
      </a>
      <button type="button" data-theme-toggle class="grid h-9 w-9 place-items-center rounded-full text-fg-2 transition hover:bg-raised hover:text-foreground" aria-label="Switch colour theme">
        <svg class="icon-sun" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2m-7.07-14.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
        <svg class="icon-moon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
      </button>
      <a href="<?php echo esc_url($cg_ig); ?>" target="_blank" rel="noreferrer" class="btn-primary hidden !min-h-[40px] !px-4 !py-2 !text-[14px] sm:inline-flex">Follow @codergallery</a>
      <button type="button" data-menu-toggle class="grid h-10 w-10 place-items-center rounded-full md:hidden" aria-label="Open menu" aria-expanded="false" aria-controls="cg-menu">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M4 5h16M4 12h16M4 19h16"/></svg>
      </button>
    </div>
  </nav>
  <div id="cg-menu" class="glass-nav mx-auto mt-2 hidden max-w-[1160px] rounded-3xl p-3 md:!hidden">
    <?php foreach ($cg_nav as [$label, $href]) : ?>
      <a href="<?php echo esc_attr($href); ?>" class="block rounded-2xl px-4 py-3 text-lg"><?php echo esc_html($label); ?></a>
    <?php endforeach; ?>
    <a href="<?php echo esc_url($cg_ig); ?>" target="_blank" rel="noreferrer" class="btn-primary mt-2 w-full">Follow @codergallery</a>
  </div>
</header>
<main id="content">
