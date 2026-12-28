<?php
// GET /api/unsub.php?t=TOKEN — stop the follow-up emails for one subscriber.
define('NX', 1);
require __DIR__ . '/_lib.php';
$t = preg_replace('/[^a-f0-9]/', '', (string)($_GET['t'] ?? ''));
$ok = false;
if (strlen($t) === 24) nx_update('subscribers', function (&$d) use ($t, &$ok) { foreach ($d as &$s) if (hash_equals($s['token'], $t)) { $s['unsub'] = true; $ok = true; } });
header('Content-Type: text/html; charset=utf-8');
header('X-Robots-Tag: noindex');
echo '<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><title>Unsubscribed</title><body style="font-family:Arial,sans-serif;display:grid;place-items:center;min-height:90vh;color:#333"><div style="text-align:center"><p style="font-size:22px">' . ($ok ? 'You are unsubscribed.' : 'This link is not valid any more.') . '</p><p><a href="https://nexolioit.com" style="color:#6a3df0">Back to nexolioit.com</a></p></div>';
