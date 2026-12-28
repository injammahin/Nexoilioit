<?php
// Sends due follow-up emails. Run from the command line (deploy.sh does it daily): php ~/public_html/api/drip.php
if (PHP_SAPI !== 'cli' && isset($_SERVER['REQUEST_METHOD'])) { http_response_code(404); exit; }
define('NX', 1);
require __DIR__ . '/_lib.php';
require __DIR__ . '/_mail.php';
require __DIR__ . '/_drip.php';
echo 'drip: sent ' . nx_drip_run() . " emails\n";
