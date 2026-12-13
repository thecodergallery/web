<?php get_header(); ?>
<div class="container pb-10 pt-36">
  <?php if (is_home()) : ?>
    <div class="rule flex items-center justify-between gap-4 pt-4"><span class="meta">The journal</span><span class="meta hidden sm:inline">React · Next.js · JavaScript · AI tools</span></div>
    <h1 class="h-page mt-12">Fresh <em>reads.</em></h1>
    <p class="muted mt-6 max-w-[38rem] text-[1.0625rem] leading-relaxed">Practical articles on React, Next.js, JavaScript and AI coding tools. Short, honest and code-first.</p>
  <?php elseif (is_search()) : ?>
    <div class="rule flex items-center justify-between gap-4 pt-4"><span class="meta">Search</span></div>
    <h1 class="h-page mt-12">Results for “<?php echo esc_html(get_search_query()); ?>”</h1>
  <?php else : ?>
    <div class="rule flex items-center justify-between gap-4 pt-4"><span class="meta"><?php echo is_category() ? 'Category' : 'Archive'; ?></span><a href="<?php echo esc_url(home_url('/')); ?>" class="meta">All posts</a></div>
    <h1 class="h-page mt-12"><?php echo esc_html(wp_strip_all_tags(get_the_archive_title())); ?></h1>
  <?php endif; ?>

  <?php
  $cats = array_values(array_filter(get_categories(['hide_empty' => true]), fn($c) => $c->slug !== 'uncategorized'));
  if ($cats && !is_search()) : ?>
    <div class="rule-2 mt-14 flex flex-wrap gap-2 pt-6" aria-label="Categories">
      <a href="<?php echo esc_url(home_url('/')); ?>" class="tab-h<?php echo is_home() ? ' is-on' : ''; ?>">All</a>
      <?php foreach ($cats as $c) : $on = is_category($c->term_id); ?>
        <a href="<?php echo esc_url(get_category_link($c)); ?>" class="tab-h<?php echo $on ? ' is-on' : ''; ?>"><?php echo esc_html($c->name); ?></a>
      <?php endforeach; ?>
    </div>
  <?php endif; ?>

  <?php if (have_posts()) : ?>
    <div class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <?php while (have_posts()) : the_post(); get_template_part('parts/card'); endwhile; ?>
    </div>
    <?php
    $links = paginate_links(['type' => 'array', 'prev_text' => '← Newer', 'next_text' => 'Older →']);
    if ($links) : ?>
      <nav class="mt-12 flex flex-wrap items-center justify-center gap-2 text-sm" aria-label="Pages">
        <?php foreach ($links as $l) echo str_replace(['page-numbers', 'current'], ['page-numbers tab-h', 'current is-on'], $l); ?>
      </nav>
    <?php endif; ?>
  <?php else : ?>
    <p class="muted mt-12">Nothing here yet.</p>
  <?php endif; ?>
</div>
<?php get_footer(); ?>
