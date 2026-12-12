<?php get_header(); ?>
<div class="container flex min-h-[70vh] flex-col items-center justify-center pt-28 text-center">
  <div class="font-mono text-sm text-brand">404</div>
  <h1 class="display mt-3 text-5xl">This page moved or never existed.</h1>
  <p class="lede mt-4">Try the latest posts, the components or the lessons instead.</p>
  <div class="mt-8 flex flex-wrap justify-center gap-3">
    <a href="<?php echo esc_url(home_url('/')); ?>" class="btn-primary">Latest posts</a>
    <a href="/components" class="btn-secondary">Components</a>
    <a href="/learn" class="btn-secondary">Learn</a>
  </div>
</div>
<?php get_footer(); ?>
