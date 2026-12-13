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
