<?php get_header(); ?>
<?php while (have_posts()) : the_post(); ?>
<article class="container pg ls"><div class="cg-post">
  <h1 class="hm-title ls-title"><?php the_title(); ?></h1>
  <div class="blog-content prose"><?php the_content(); ?></div>
</div></article>
<?php endwhile; ?>
<?php get_footer(); ?>
