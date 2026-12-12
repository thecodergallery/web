</main>
<?php
// parts/footer.html is rendered from the React SiteFooter at build time, so both sites share one footer.
$cg_footer = get_template_directory() . '/parts/footer.html';
if (file_exists($cg_footer)) echo file_get_contents($cg_footer);
wp_footer();
?>
</body>
</html>
