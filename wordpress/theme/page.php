<?php get_header(); ?>
<?php while (have_posts()) : the_post(); ?>
<article class="container max-w-3xl pb-10 pt-32 sm:pt-36">
  <h1 class="display text-4xl sm:text-5xl"><?php the_title(); ?></h1>
  <div class="blog-content prose mt-8 max-w-none"><?php the_content(); ?></div>
</article>
<?php endwhile; ?>
<?php get_footer(); ?>
