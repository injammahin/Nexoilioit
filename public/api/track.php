<?php
// Records contact clicks (WhatsApp, email, phone) with the page they came from, for the admin dashboard.
// Leads and bookings are already stored by lead.php. Sent with navigator.sendBeacon, so the reply is ignored.
define('NX', 1);
require __DIR__ . '/_lib.php';
header('X-Robots-Tag: noindex, nofollow');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') nx_json(['ok' => false], 405);
$in = json_decode((string)file_get_contents('php://input', false, null, 0, 4000), true) ?: [];
$type = nx_str($in['type'] ?? '', 20);
if (!in_array($type, ['whatsapp', 'email', 'phone'], true)) nx_json(['ok' => false], 400);
$ua = $_SERVER['HTTP_USER_AGENT'] ?? '';
if ($ua === '' || preg_match('/bot|crawl|spider|slurp|headless|lighthouse|preview/i', $ua)) nx_json(['ok' => true]);
$ip = nx_ip();
if (!nx_rate('track', $ip, 120, 600)) nx_json(['ok' => true]);
$ev = [
  'id' => bin2hex(random_bytes(6)),
  'at' => gmdate('c'),
  'type' => $type,
  'page' => nx_str($in['page'] ?? '', 300),
  'label' => nx_str($in['label'] ?? '', 120),
  'ref' => nx_str($in['ref'] ?? '', 300),
  'utm' => nx_str($in['utm'] ?? '', 120),
  'geo' => nx_geo(),
  'mobile' => (bool)preg_match('/Mobi|Android|iPhone/i', $ua),
];
nx_update('events', function (&$d) use ($ev) { array_unshift($d, $ev); if (count($d) > 20000) $d = array_slice($d, 0, 20000); });
nx_json(['ok' => true]);
