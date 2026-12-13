<?php get_header(); ?>
<div class="container flex min-h-[70vh] flex-col items-center justify-center pt-28 text-center">
  <div class="meta">Error 404</div>
  <h1 class="h-page mt-6 max-w-3xl">This post moved, or <em>never existed.</em></h1>
  <p class="muted mt-6">Try the latest posts, the components or the lessons instead.</p>
  <div class="mt-8 flex flex-wrap justify-center gap-3">
    <a href="<?php echo esc_url(home_url('/')); ?>" class="btn-primary">Latest posts</a>
    <a href="/components" class="btn-secondary">Components</a>
    <a href="/learn" class="btn-secondary">Learn</a>
  </div>
</div>
<?php get_footer(); ?>
