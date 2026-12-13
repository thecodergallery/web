<?php get_header(); ?>
<?php while (have_posts()) : the_post(); $cat = get_the_category(); ?>
<article class="container max-w-3xl pb-10 pt-32 sm:pt-36">
  <div class="rule flex items-center justify-between gap-4 pt-4">
  <a href="<?php echo esc_url(home_url('/')); ?>" class="h-link meta !text-[11.5px]">
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5m7 7-7-7 7-7"/></svg> The journal
  </a>
  <div class="meta flex flex-wrap justify-end gap-x-3 gap-y-1">
    <?php if ($cat && $cat[0]->slug !== 'uncategorized') : ?><a href="<?php echo esc_url(get_category_link($cat[0])); ?>" style="color:var(--h-accent)"><?php echo esc_html($cat[0]->name); ?></a><span aria-hidden="true">·</span><?php endif; ?>
    <time datetime="<?php echo esc_attr(get_the_date('c')); ?>"><?php echo esc_html(get_the_date('M j, Y')); ?></time>
    <span aria-hidden="true">·</span><span><?php echo cg_reading_time(); ?> min read</span>
  </div>
  </div>
  <h1 class="h-title mt-10"><?php the_title(); ?></h1>
  <?php if (has_post_thumbnail()) : ?>
    <div class="frame mt-10"><div class="overflow-hidden rounded-sm"><?php the_post_thumbnail('large', ['class' => 'h-auto w-full']); ?></div></div>
  <?php endif; ?>
  <div class="blog-content prose mt-8 max-w-none">
    <?php the_content(); ?>
  </div>

  <aside class="panel-h mt-14 flex flex-col items-start gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
    <div>
      <div class="text-xl font-medium tracking-tight">Like this? There's <span class="serif-num">more every week.</span></div>
      <p class="muted mt-1 text-sm">138K developers follow @codergallery for daily React and JavaScript tips.</p>
    </div>
    <div class="flex flex-wrap gap-2">
      <a href="https://instagram.com/codergallery" target="_blank" rel="noreferrer" class="btn-primary">Follow on Instagram</a>
      <a href="/components" class="btn-secondary">Free components</a>
    </div>
  </aside>

  <?php $prev = get_previous_post(); $next = get_next_post(); if ($prev || $next) : ?>
    <nav class="mt-10 grid gap-4 sm:grid-cols-2" aria-label="More posts">
      <?php if ($prev) : ?>
        <a href="<?php echo esc_url(get_permalink($prev)); ?>" class="panel-h work group block p-5"><div class="meta">Previous</div><div class="work-title mt-2 font-medium leading-snug"><?php echo esc_html(get_the_title($prev)); ?></div></a>
      <?php else : ?><span></span><?php endif; ?>
      <?php if ($next) : ?>
        <a href="<?php echo esc_url(get_permalink($next)); ?>" class="panel-h work group block p-5 sm:text-right"><div class="meta">Next</div><div class="work-title mt-2 font-medium leading-snug"><?php echo esc_html(get_the_title($next)); ?></div></a>
      <?php endif; ?>
    </nav>
  <?php endif; ?>
</article>
<?php endwhile; ?>
<?php get_footer(); ?>
