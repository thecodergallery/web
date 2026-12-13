<?php $cat = get_the_category(); ?>
<article class="panel-h work group relative flex flex-col p-6 sm:p-7">
  <div class="meta flex items-center justify-between gap-3">
    <time datetime="<?php echo esc_attr(get_the_date('c')); ?>"><?php echo esc_html(get_the_date('M j, Y')); ?></time>
    <span><?php echo cg_reading_time(); ?> min read</span>
  </div>
  <h2 class="work-title mt-5 text-xl font-medium leading-snug tracking-tight">
    <a href="<?php the_permalink(); ?>" class="after:absolute after:inset-0"><?php the_title(); ?></a>
  </h2>
  <p class="muted mt-3 flex-1 text-[15px] leading-relaxed"><?php echo esc_html(wp_strip_all_tags(get_the_excerpt())); ?></p>
  <div class="mt-5 flex items-center justify-between text-sm">
    <?php if ($cat && $cat[0]->slug !== 'uncategorized') : ?>
      <span class="meta chip-h !py-1 !text-[10.5px]"><?php echo esc_html($cat[0]->name); ?></span>
    <?php else : ?><span></span><?php endif; ?>
    <span class="h-link">Read <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7"/></svg></span>
  </div>
</article>
