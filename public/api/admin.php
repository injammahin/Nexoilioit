<?php
// Admin API for the leads dashboard (/admin). Session cookie auth.
define('NX', 1);
require __DIR__ . '/_lib.php';
header('X-Robots-Tag: noindex, nofollow');

nx_session();
$a = $_GET['a'] ?? '';
$post = $_SERVER['REQUEST_METHOD'] === 'POST';

// CSRF: state-changing requests must come from our own page (custom header + SameSite=Strict cookie).
if ($post && ($_SERVER['HTTP_X_NX'] ?? '') !== '1') nx_json(['ok' => false, 'error' => 'Bad request'], 400);

$authed = !empty($_SESSION['nx_admin']) && ($_SESSION['nx_exp'] ?? 0) > time();
if ($authed) $_SESSION['nx_exp'] = time() + 8 * 3600;

if ($a === 'login' && $post) {
  $ip = nx_ip();
  if (!nx_rate('login', $ip, 6, 900)) nx_json(['ok' => false, 'error' => 'Too many attempts. Try again in 15 minutes.'], 429);
  $in = nx_body();
  $admin = nx_admin();
  $ok = hash_equals(strtolower($admin['email']), strtolower(nx_str($in['email'] ?? '', 200))) && password_verify((string)($in['password'] ?? ''), $admin['hash']);
  if (!$ok) { usleep(400000); nx_json(['ok' => false, 'error' => 'Wrong email or password.'], 401); }
  session_regenerate_id(true);
  $_SESSION['nx_admin'] = $admin['email'];
  $_SESSION['nx_exp'] = time() + 8 * 3600;
  nx_json(['ok' => true, 'email' => $admin['email'], 'changed' => !empty($admin['changed'])]);
}

if ($a === 'me') {
  if (!$authed) nx_json(['ok' => false], 401);
  $admin = nx_admin();
  nx_json(['ok' => true, 'email' => $admin['email'], 'changed' => !empty($admin['changed'])]);
}

if (!$authed) nx_json(['ok' => false, 'error' => 'Please log in.'], 401);

switch ($a) {
  case 'logout':
    $_SESSION = []; session_destroy();
    nx_json(['ok' => true]);

  case 'list':
    $mail = is_file(nx_dir() . '/mail-status.json') ? json_decode((string)file_get_contents(nx_dir() . '/mail-status.json'), true) : null;
    nx_json(['ok' => true, 'leads' => nx_read('leads'), 'events' => array_slice(nx_read('events'), 0, 10000), 'statuses' => NX_STATUSES, 'mail' => $mail]);

  case 'update':
    if (!$post) break;
    $in = nx_body(); $id = nx_str($in['id'] ?? '', 32);
    $lead = nx_update('leads', function (&$d) use ($id, $in) {
      foreach ($d as &$l) if ($l['id'] === $id) {
        if (isset($in['status']) && in_array($in['status'], NX_STATUSES, true)) $l['status'] = $in['status'];
        if (isset($in['notes'])) $l['notes'] = nx_str($in['notes'], 5000);
        $l['updated'] = gmdate('c');
        return $l;
      }
      return null;
    });
    $lead ? nx_json(['ok' => true, 'lead' => $lead]) : nx_json(['ok' => false, 'error' => 'Not found'], 404);

  case 'delete':
    if (!$post) break;
    $in = nx_body(); $ids = array_map(fn($x) => nx_str($x, 32), (array)($in['ids'] ?? [$in['id'] ?? '']));
    nx_update('leads', function (&$d) use ($ids) { $d = array_values(array_filter($d, fn($l) => !in_array($l['id'], $ids, true))); });
    nx_json(['ok' => true]);

  case 'password':
    if (!$post) break;
    $in = nx_body(); $admin = nx_admin();
    if (!password_verify((string)($in['current'] ?? ''), $admin['hash'])) nx_json(['ok' => false, 'error' => 'Current password is wrong.'], 400);
    $new = (string)($in['next'] ?? '');
    if (strlen($new) < 8) nx_json(['ok' => false, 'error' => 'Use at least 8 characters.'], 400);
    nx_update('admin', function (&$d) use ($new) { $d['hash'] = password_hash($new, PASSWORD_DEFAULT); $d['changed'] = true; });
    nx_json(['ok' => true]);

  case 'clear-events':
    if (!$post) break;
    nx_update('events', function (&$d) { $d = []; });
    nx_json(['ok' => true]);

  case 'export':
    $leads = nx_read('leads');
    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename="nexolio-leads-' . gmdate('Y-m-d') . '.csv"');
    $out = fopen('php://output', 'w');
    fwrite($out, "\xEF\xBB\xBF");
    $cols = ['created', 'status', 'name', 'email', 'phone', 'company', 'country', 'geo', 'service', 'package', 'budget', 'timeline', 'source', 'message', 'estimate', 'page', 'referrer', 'utm', 'extra', 'notes'];
    fputcsv($out, $cols);
    foreach ($leads as $l) {
      $row = [];
      foreach ($cols as $c) { $v = $l[$c] ?? ''; $v = is_array($v) ? json_encode($v, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) : (string)$v; $row[] = preg_match('/^[=+\-@]/', $v) ? "'$v" : $v; }
      fputcsv($out, $row);
    }
    exit;
}

nx_json(['ok' => false, 'error' => 'Unknown action'], 400);
