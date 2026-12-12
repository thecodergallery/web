<?php $cat = get_the_category(); ?>
<article class="card-spot flex flex-col p-6">
  <div class="flex items-center justify-between gap-3 font-mono text-xs text-fg-3">
    <time datetime="<?php echo esc_attr(get_the_date('c')); ?>"><?php echo esc_html(get_the_date('M j, Y')); ?></time>
    <span><?php echo cg_reading_time(); ?> min read</span>
  </div>
  <h2 class="mt-4 text-xl font-semibold leading-snug">
    <a href="<?php the_permalink(); ?>" class="after:absolute after:inset-0"><?php the_title(); ?></a>
  </h2>
  <p class="mt-3 flex-1 text-[15px] text-fg-2"><?php echo esc_html(wp_strip_all_tags(get_the_excerpt())); ?></p>
  <div class="mt-5 flex items-center justify-between text-sm">
    <?php if ($cat && $cat[0]->slug !== 'uncategorized') : ?>
      <span class="chip !py-1 !text-[10.5px]"><?php echo esc_html($cat[0]->name); ?></span>
    <?php else : ?><span></span><?php endif; ?>
    <span class="inline-flex items-center gap-1 font-medium text-foreground">Read <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7"/></svg></span>
  </div>
</article>
