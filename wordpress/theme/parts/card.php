<li>
  <a href="<?php the_permalink(); ?>">
    <span>
      <strong><?php the_title(); ?></strong>
      <small><time datetime="<?php echo esc_attr(get_the_date('c')); ?>"><?php echo esc_html(get_the_date('F j, Y')); ?></time>, <?php echo cg_reading_time(); ?> min read</small>
    </span>
    <i aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10M7 17 17 7"/></svg></i>
  </a>
</li>
