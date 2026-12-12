<?php get_header(); ?>
<div class="container pb-10 pt-36">
  <?php if (is_home()) : ?>
    <div class="mono-label text-brand">Blog</div>
    <h1 class="display mt-3 text-5xl sm:text-6xl">Fresh <span class="text-brand-gradient">reads.</span></h1>
    <p class="lede mt-4 max-w-2xl">Practical articles on React, Next.js, JavaScript and AI coding tools. Short, honest and code-first.</p>
  <?php elseif (is_search()) : ?>
    <div class="mono-label text-brand">Search</div>
    <h1 class="display mt-3 text-4xl sm:text-5xl">Results for “<?php echo esc_html(get_search_query()); ?>”</h1>
  <?php else : ?>
    <div class="mono-label text-brand"><?php echo is_category() ? 'Category' : 'Archive'; ?></div>
    <h1 class="display mt-3 text-4xl sm:text-5xl"><?php echo esc_html(wp_strip_all_tags(get_the_archive_title())); ?></h1>
  <?php endif; ?>

  <?php
  $cats = array_values(array_filter(get_categories(['hide_empty' => true]), fn($c) => $c->slug !== 'uncategorized'));
  if ($cats && !is_search()) : ?>
    <div class="mt-8 flex flex-wrap gap-2" aria-label="Categories">
      <a href="<?php echo esc_url(home_url('/')); ?>" class="rounded-full px-4 py-1.5 text-sm transition <?php echo is_home() ? 'bg-brand-gradient font-medium text-[hsl(var(--primary-foreground))]' : 'border border-line-strong text-fg-2 hover:text-foreground'; ?>">All</a>
      <?php foreach ($cats as $c) : $on = is_category($c->term_id); ?>
        <a href="<?php echo esc_url(get_category_link($c)); ?>" class="rounded-full px-4 py-1.5 text-sm transition <?php echo $on ? 'bg-brand-gradient font-medium text-[hsl(var(--primary-foreground))]' : 'border border-line-strong text-fg-2 hover:text-foreground'; ?>"><?php echo esc_html($c->name); ?></a>
      <?php endforeach; ?>
    </div>
  <?php endif; ?>

  <?php if (have_posts()) : ?>
    <div class="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      <?php while (have_posts()) : the_post(); get_template_part('parts/card'); endwhile; ?>
    </div>
    <?php
    $links = paginate_links(['type' => 'array', 'prev_text' => '← Newer', 'next_text' => 'Older →']);
    if ($links) : ?>
      <nav class="mt-12 flex flex-wrap items-center justify-center gap-2 text-sm" aria-label="Pages">
        <?php foreach ($links as $l) echo str_replace(['page-numbers', 'current'], ['page-numbers rounded-full border border-line-strong px-4 py-2 hover:border-brand/50', 'current bg-raised'], $l); ?>
      </nav>
    <?php endif; ?>
  <?php else : ?>
    <p class="lede mt-12">Nothing here yet.</p>
  <?php endif; ?>
</div>
<?php get_footer(); ?>
