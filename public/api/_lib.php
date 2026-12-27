<?php
// Shared helpers for the leads API. Not reachable directly (see .htaccess + guard below).
if (!defined('NX')) { http_response_code(404); exit; }

const NX_ADMIN_EMAIL = 'mahin@gmail.com';
const NX_ADMIN_DEFAULT_PASSWORD = '123456';     // used only until the password is changed in the admin panel
const NX_NOTIFY_EMAIL = 'nexolioit@gmail.com';  // gets an email for every new lead (best effort)
const NX_STATUSES = ['new', 'contacted', 'qualified', 'proposal', 'won', 'lost', 'spam'];

header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');
header('Cache-Control: no-store');

/** Data lives OUTSIDE public_html so deploys never touch it and it is never web-readable. */
function nx_dir(): string {
  $env = getenv('NX_DATA');
  $root = $_SERVER['DOCUMENT_ROOT'] ?? '';
  $dir = $env ?: (($root ? dirname(rtrim($root, '/\\')) : dirname(__DIR__, 2)) . '/nexolio-data');
  if (!is_dir($dir)) @mkdir($dir, 0700, true);
  return $dir;
}

/** Per-install random secret for signing form tokens (created on first use, kept outside the web root). */
function nx_secret(): string {
  $path = nx_dir() . '/secret.key';
  if (!is_file($path)) { file_put_contents($path, bin2hex(random_bytes(32)), LOCK_EX); @chmod($path, 0600); }
  return trim(file_get_contents($path));
}

function nx_json($data, int $code = 200): void {
  http_response_code($code);
  header('Content-Type: application/json; charset=utf-8');
  echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
  exit;
}

/** Read-modify-write a JSON file under an exclusive lock. */
function nx_update(string $name, callable $fn) {
  $path = nx_dir() . "/$name.json";
  $fh = fopen($path, 'c+');
  if (!$fh) nx_json(['ok' => false, 'error' => 'Storage is not writable'], 500);
  flock($fh, LOCK_EX);
  $raw = stream_get_contents($fh);
  $data = $raw ? (json_decode($raw, true) ?: []) : [];
  $result = $fn($data);
  ftruncate($fh, 0); rewind($fh);
  fwrite($fh, json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT));
  fflush($fh); flock($fh, LOCK_UN); fclose($fh);
  return $result;
}

function nx_read(string $name): array {
  $path = nx_dir() . "/$name.json";
  if (!is_file($path)) return [];
  $fh = fopen($path, 'r'); flock($fh, LOCK_SH);
  $data = json_decode(stream_get_contents($fh), true) ?: [];
  flock($fh, LOCK_UN); fclose($fh);
  return $data;
}

function nx_ip(): string {
  $ip = $_SERVER['HTTP_CF_CONNECTING_IP'] ?? $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
  return substr(preg_replace('/[^0-9a-fA-F:.]/', '', $ip), 0, 45);
}

/** Sliding-window rate limit per key. Returns false when over the limit. */
function nx_rate(string $bucket, string $key, int $max, int $window): bool {
  return nx_update("rate-$bucket", function (&$d) use ($key, $max, $window) {
    $now = time();
    foreach ($d as $k => $hits) { $d[$k] = array_values(array_filter($hits, fn($t) => $t > $now - $window)); if (!$d[$k]) unset($d[$k]); }
    $hits = $d[$key] ?? [];
    if (count($hits) >= $max) return false;
    $hits[] = $now; $d[$key] = $hits;
    return true;
  });
}

function nx_str($v, int $max = 500): string {
  if (is_array($v) || is_object($v)) return '';
  $s = trim(str_replace("\0", '', (string)$v));
  return mb_substr($s, 0, $max);
}

/** Recursively keep scalar values only, bounded in size. */
function nx_clean($v, int $depth = 0) {
  if ($depth > 3) return null;
  if (is_array($v)) {
    $out = []; $i = 0;
    foreach ($v as $k => $x) { if (++$i > 60) break; $out[nx_str($k, 60)] = nx_clean($x, $depth + 1); }
    return $out;
  }
  if (is_bool($v) || is_int($v) || is_float($v) || $v === null) return $v;
  return nx_str($v, 2000);
}

function nx_body(): array {
  $raw = file_get_contents('php://input', false, null, 0, 64 * 1024) ?: '';
  $data = json_decode($raw, true);
  return is_array($data) ? $data : $_POST;
}

function nx_admin(): array {
  $a = nx_read('admin');
  if (empty($a['hash'])) {
    $a = ['email' => NX_ADMIN_EMAIL, 'hash' => password_hash(NX_ADMIN_DEFAULT_PASSWORD, PASSWORD_DEFAULT), 'changed' => false];
    nx_update('admin', function (&$d) use ($a) { $d = $a; });
  }
  return $a;
}

function nx_session(): void {
  $https = (($_SERVER['HTTPS'] ?? '') && $_SERVER['HTTPS'] !== 'off') || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');
  session_name('NXADMIN');
  session_set_cookie_params(['lifetime' => 0, 'path' => '/api/', 'secure' => $https, 'httponly' => true, 'samesite' => 'Strict']);
  @mkdir(nx_dir() . '/sessions', 0700, true);
  session_save_path(nx_dir() . '/sessions');
  session_start();
}
