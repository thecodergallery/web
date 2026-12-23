<?php get_header(); ?>
<div class="container pg">
  <header class="pg-head">
  <?php if (is_home()) : ?>
    <h1 class="hm-display"><span class="hm-mask"><span>Fresh reads.</span></span><span class="hm-mask"><span class="hm-quiet">Code first.</span></span></h1>
    <p class="hm-lead hm-rise" style="--i:3">Practical articles on React, Next.js, JavaScript and AI coding tools. Short and honest.</p>
  <?php elseif (is_search()) : ?>
    <h1 class="hm-title">Results for <span class="hm-quiet"><?php echo esc_html(get_search_query()); ?></span></h1>
  <?php else : ?>
    <h1 class="hm-display"><span class="hm-mask"><span><?php echo esc_html(is_category() ? single_cat_title('', false) : wp_strip_all_tags(get_the_archive_title())); ?></span></span></h1>
  <?php endif; ?>
  </header>

  <?php
  $cats = array_values(array_filter(get_categories(['hide_empty' => true]), fn($c) => $c->slug !== 'uncategorized'));
  if ($cats && !is_search()) : ?>
    <nav class="cg-cats" aria-label="Categories">
      <a href="<?php echo esc_url(home_url('/')); ?>" class="alt-action is-small<?php echo is_home() ? ' is-on' : ''; ?>">All</a>
      <?php foreach ($cats as $c) : $on = is_category($c->term_id); ?>
        <a href="<?php echo esc_url(get_category_link($c)); ?>" class="alt-action is-small<?php echo $on ? ' is-on' : ''; ?>"><?php echo esc_html($c->name); ?></a>
      <?php endforeach; ?>
    </nav>
  <?php endif; ?>

  <?php if (have_posts()) : ?>
    <ul class="row-list row-posts mt-12">
      <?php while (have_posts()) : the_post(); get_template_part('parts/card'); endwhile; ?>
    </ul>
    <?php
    $links = paginate_links(['type' => 'array', 'prev_text' => '← Newer', 'next_text' => 'Older →']);
    if ($links) : ?>
      <nav class="cg-pages" aria-label="Pages">
        <?php foreach ($links as $l) echo str_replace(['page-numbers', 'current'], ['page-numbers alt-action is-small', 'current'], $l); ?>
      </nav>
    <?php endif; ?>
  <?php else : ?>
    <p class="muted mt-12">Nothing here yet.</p>
  <?php endif; ?>
</div>
<?php get_footer(); ?>
