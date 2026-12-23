<?php
// Unknown addresses end up here (see the last rule in .htaccess). LiteSpeed on Hostinger answers with its
// built-in error page instead of ErrorDocument, so this sends our own page with a real 404 status.
http_response_code(404);
header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-cache');
readfile(__DIR__ . '/404.html');
