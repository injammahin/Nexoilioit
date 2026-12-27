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

/** Cloudflare's published edge ranges (https://www.cloudflare.com/ips/). */
const NX_CF_RANGES = ['173.245.48.0/20', '103.21.244.0/22', '103.22.200.0/22', '103.31.4.0/22', '141.101.64.0/18', '108.162.192.0/18',
  '190.93.240.0/20', '188.114.96.0/20', '197.234.240.0/22', '198.41.128.0/17', '162.158.0.0/15', '104.16.0.0/13', '104.24.0.0/14',
  '172.64.0.0/13', '131.0.72.0/22', '2400:cb00::/32', '2606:4700::/32', '2803:f800::/32', '2405:b500::/32', '2405:8100::/32',
  '2a06:98c0::/29', '2c0f:f248::/32'];

function nx_in_cidr(string $ip, string $cidr): bool {
  [$net, $bits] = explode('/', $cidr);
  $a = @inet_pton($ip); $b = @inet_pton($net);
  if ($a === false || $b === false || strlen($a) !== strlen($b)) return false;
  $bits = (int)$bits; $bytes = intdiv($bits, 8); $rest = $bits % 8;
  if (substr($a, 0, $bytes) !== substr($b, 0, $bytes)) return false;
  if ($rest === 0) return true;
  $mask = (0xFF << (8 - $rest)) & 0xFF;
  return (ord($a[$bytes]) & $mask) === (ord($b[$bytes]) & $mask);
}

/** Visitor IP. The CF-Connecting-IP header is trusted only when the request really comes from Cloudflare,
    otherwise anyone could send a fake header to dodge the rate limits. */
function nx_ip(): string {
  $remote = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
  $ip = $remote;
  $cf = $_SERVER['HTTP_CF_CONNECTING_IP'] ?? '';
  if ($cf !== '' && filter_var($cf, FILTER_VALIDATE_IP)) {
    foreach (NX_CF_RANGES as $r) if (nx_in_cidr($remote, $r)) { $ip = $cf; break; }
  }
  return substr(preg_replace('/[^0-9a-fA-F:.]/', '', $ip), 0, 45);
}

/** True when the request really arrived through Cloudflare's network. */
function nx_via_cf(): bool {
  $remote = $_SERVER['REMOTE_ADDR'] ?? '';
  foreach (NX_CF_RANGES as $r) if (nx_in_cidr($remote, $r)) return true;
  return false;
}

/** Visitor country code from Cloudflare (e.g. "US"), '' when unknown. */
function nx_geo(): string {
  $c = strtoupper(preg_replace('/[^A-Za-z]/', '', $_SERVER['HTTP_CF_IPCOUNTRY'] ?? ''));
  return (strlen($c) === 2 && $c !== 'XX' && $c !== 'T1' && nx_via_cf()) ? $c : '';
}

/** Turnstile keys, both kept on the server in nexolio-data/ (outside public_html):
    turnstile-site.txt (public site key, sent to the forms) and turnstile-secret.txt (private).
    The check is ON only when BOTH exist, so the forms and the server can never disagree. */
function nx_turnstile_keys(): array {
  $read = function (string $name, string $env): string {
    $v = getenv($env) ?: '';
    $f = nx_dir() . "/$name";
    if ($v === '' && is_file($f)) $v = trim((string)file_get_contents($f));
    return $v;
  };
  $site = $read('turnstile-site.txt', 'NX_TURNSTILE_SITE');
  $secret = $read('turnstile-secret.txt', 'NX_TURNSTILE_SECRET');
  return ($site !== '' && $secret !== '') ? [$site, $secret] : ['', ''];
}

/** Ask Cloudflare whether a Turnstile token is valid. true / false, or null if Cloudflare could not be reached. */
function nx_turnstile_verify(string $secret, string $token, string $ip): ?bool {
  $post = http_build_query(['secret' => $secret, 'response' => $token, 'remoteip' => $ip]);
  $url = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
  $raw = false;
  if (function_exists('curl_init')) {
    $ch = curl_init($url);
    curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_POSTFIELDS => $post, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 6, CURLOPT_CONNECTTIMEOUT => 4]);
    $raw = curl_exec($ch);
    curl_close($ch);
  } else {
    $ctx = stream_context_create(['http' => ['method' => 'POST', 'header' => "Content-Type: application/x-www-form-urlencoded\r\n", 'content' => $post, 'timeout' => 6]]);
    $raw = @file_get_contents($url, false, $ctx);
  }
  if (!$raw) return null;
  $j = json_decode($raw, true);
  return is_array($j) ? !empty($j['success']) : null;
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
