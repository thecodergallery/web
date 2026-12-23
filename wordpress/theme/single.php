<?php get_header(); ?>
<?php while (have_posts()) : the_post(); $cat = get_the_category(); ?>
<article class="container pg ls">
<div class="ls-bar" aria-hidden="true"></div>
<div class="cg-post">
  <div class="cg-post-meta">
    <a href="<?php echo esc_url(home_url('/')); ?>">Blog</a>
    <?php if ($cat && $cat[0]->slug !== 'uncategorized') : ?><a href="<?php echo esc_url(get_category_link($cat[0])); ?>"><?php echo esc_html($cat[0]->name); ?></a><?php endif; ?>
    <time datetime="<?php echo esc_attr(get_the_date('c')); ?>"><?php echo esc_html(get_the_date('F j, Y')); ?></time>
    <span><?php echo cg_reading_time(); ?> min read</span>
  </div>
  <h1 class="hm-title ls-title"><?php the_title(); ?></h1>
  <?php if (has_post_thumbnail()) : ?>
    <div class="cg-post-image"><?php the_post_thumbnail('large', ['class' => 'h-auto w-full']); ?></div>
  <?php endif; ?>
  <div class="blog-content prose">
    <?php the_content(); ?>
  </div>

  <aside class="cg-follow">
    <p>Get tips like this every day. <span class="hm-quiet">138K developers already do.</span></p>
    <div class="hm-actions">
      <a href="https://instagram.com/codergallery" target="_blank" rel="noreferrer" class="main-action">Follow on Instagram</a>
      <a href="/components" class="alt-action">Browse free components</a>
    </div>
  </aside>

  <?php $older = get_previous_post(); $newer = get_next_post(); $more = $older ?: $newer; if ($more) : ?>
    <a href="<?php echo esc_url(get_permalink($more)); ?>" class="ls-next">
      <span>Read next</span>
      <strong><?php echo esc_html(get_the_title($more)); ?></strong>
      <i aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10M7 17 17 7"/></svg></i>
    </a>
  <?php endif; ?>
</div>
</article>
<?php endwhile; ?>
<?php get_footer(); ?>
