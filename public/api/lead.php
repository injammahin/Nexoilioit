<?php
// POST /api/lead.php  — stores a lead from any form on the site.
define('NX', 1);
require __DIR__ . '/_lib.php';

// Per-IP ceilings. Bots are stopped by the token, proof of work and honeypot; these only cap floods.
const NX_LEADS_PER_10MIN = 2000;   // ~12,000 an hour per IP
const NX_TOKENS_PER_10MIN = 4000;
const NX_POW_BITS = 16; // proof-of-work difficulty: ~65k SHA-256 hashes, a fraction of a second in a browser

// GET ?a=token -> one-time signed challenge. Forms must solve it before they can submit.
if (($_GET['a'] ?? '') === 'token') {
  // generous: offices and mobile networks put many visitors behind one IP
if (!nx_rate('token', nx_ip(), NX_TOKENS_PER_10MIN, 600)) nx_json(['ok' => false], 429);
  $tok = time() . '.' . bin2hex(random_bytes(8));
  nx_json(['ok' => true, 'token' => $tok . '.' . hash_hmac('sha256', $tok, nx_secret()), 'bits' => NX_POW_BITS, 'ts' => nx_turnstile_keys()[0]]);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') nx_json(['ok' => false, 'error' => 'Method not allowed'], 405);

$in = nx_body();
$ip = nx_ip();
$bot = fn() => nx_json(['ok' => true]); // never tell a bot which check it failed

// 1. Hidden honeypot field filled, or submitted inhumanly fast after the form opened.
if (nx_str($in['website'] ?? '') !== '' || (int)($in['t'] ?? 0) < 1500) $bot();

// 2. Valid, unexpired, unused signed token that is at least 3 seconds old.
$parts = explode('.', nx_str($in['token'] ?? '', 200));
if (count($parts) !== 3 || !hash_equals(hash_hmac('sha256', $parts[0] . '.' . $parts[1], nx_secret()), $parts[2])) nx_json(['ok' => false, 'error' => 'Please reload the page and try again.'], 400);
$age = time() - (int)$parts[0];
if ($age < 3) nx_json(['ok' => false, 'error' => 'Please wait a moment and try again.'], 400);
if ($age > 7200) nx_json(['ok' => false, 'error' => 'Your session expired. Please reload the page and try again.'], 400);

// 3. Proof of work: sha256(token + nonce) must start with NX_POW_BITS zero bits.
$h = hash('sha256', $in['token'] . ':' . nx_str($in['pow'] ?? '', 20), true);
$zeros = 0;
for ($i = 0; $i < 4 && $zeros < NX_POW_BITS; $i++) { $b = ord($h[$i]); if ($b === 0) { $zeros += 8; continue; } while (!($b & 0x80)) { $zeros++; $b <<= 1; } break; }
if ($zeros < NX_POW_BITS) $bot();

// 4. Each token works once.
$fresh = nx_update('tokens', function (&$d) use ($parts) {
  $now = time();
  $d = array_filter($d, fn($t) => $t > $now - 7200);
  if (isset($d[$parts[1]])) return false;
  $d[$parts[1]] = $now; return true;
});
if (!$fresh) $bot();

// 4b. Cloudflare Turnstile, when a secret is configured. If Cloudflare itself is unreachable the lead is
// accepted (the token, proof of work and honeypot above still apply) so an outage never loses real clients.
[, $tsSecret] = nx_turnstile_keys();
if ($tsSecret !== '') {
  $cf = nx_str($in['cf'] ?? '', 2048);
  if ($cf === '') nx_json(['ok' => false, 'error' => 'Please complete the security check and try again.'], 400);
  if (nx_turnstile_verify($tsSecret, $cf, $ip) === false) nx_json(['ok' => false, 'error' => 'Security check failed. Please reload the page and try again.'], 400);
}

// 5. Rate limit per IP.
if (!nx_rate('lead', $ip, NX_LEADS_PER_10MIN, 600)) nx_json(['ok' => false, 'error' => 'Too many submissions. Please try again in a few minutes or message us on WhatsApp.'], 429);

// 6. Spammy content: many links, link-only names, typical spam phrases.
$text = implode(' ', array_map(fn($k) => nx_str($in[$k] ?? '', 5000), ['name', 'company', 'message']));
if (preg_match_all('~https?://|www\.~i', $text) > 3 || preg_match('~https?://|www\.~i', nx_str($in['name'] ?? '')) || preg_match('~\b(viagra|casino|crypto ?invest|seo ?backlinks?|guest ?post|loan ?offer|bitcoin ?doubl)~i', $text)) $bot();

$email = filter_var(nx_str($in['email'] ?? '', 200), FILTER_VALIDATE_EMAIL) ?: '';
$phone = preg_replace('/[^0-9+()\-\s]/', '', nx_str($in['phone'] ?? '', 40));
if (!$email && strlen(preg_replace('/\D/', '', $phone)) < 6) nx_json(['ok' => false, 'error' => 'Please add a valid email or phone number.'], 422);

$known = ['name', 'email', 'phone', 'company', 'country', 'service', 'budget', 'timeline', 'message', 'source', 'page', 'referrer', 'package'];
$lead = [
  'id' => bin2hex(random_bytes(8)),
  'created' => gmdate('c'),
  'status' => 'new',
  'notes' => '',
  'name' => nx_str($in['name'] ?? '', 120),
  'email' => $email,
  'phone' => $phone,
  'company' => nx_str($in['company'] ?? '', 160),
  'country' => nx_str($in['country'] ?? '', 80),
  'service' => nx_str($in['service'] ?? '', 160),
  'budget' => nx_str($in['budget'] ?? '', 80),
  'timeline' => nx_str($in['timeline'] ?? '', 80),
  'message' => nx_str($in['message'] ?? '', 5000),
  'source' => nx_str($in['source'] ?? 'website', 60),
  'package' => nx_str($in['package'] ?? '', 120),
  'page' => nx_str($in['page'] ?? '', 300),
  'referrer' => nx_str($in['referrer'] ?? '', 300),
  'utm' => nx_clean($in['utm'] ?? []),
  'estimate' => nx_clean($in['estimate'] ?? null),
  'extra' => nx_clean(array_diff_key(is_array($in['extra'] ?? null) ? $in['extra'] : [], array_flip($known))),
  'geo' => nx_geo(),
  'ip' => $ip,
  'ua' => nx_str($_SERVER['HTTP_USER_AGENT'] ?? '', 300),
];

// 7. Same person sending the same thing twice within 10 minutes: keep one.
$dupe = nx_update('leads', function (&$d) use ($lead) {
  foreach (array_slice($d, 0, 50) as $l) {
    if (strtotime($l['created']) > time() - 600 && $l['email'] === $lead['email'] && $l['phone'] === $lead['phone'] && $l['message'] === $lead['message']) return true;
  }
  array_unshift($d, $lead); return false;
});
if ($dupe) nx_json(['ok' => true]);

// The lead is saved: answer the visitor now, so nothing below can turn a saved lead into an error.
ignore_user_abort(true);
$out = json_encode(['ok' => true, 'id' => $lead['id']]);
http_response_code(200);
header('Content-Type: application/json; charset=utf-8');
header('Content-Length: ' . strlen($out));
header('Connection: close');
echo $out;
if (function_exists('fastcgi_finish_request')) fastcgi_finish_request();
elseif (function_exists('litespeed_finish_request')) litespeed_finish_request();
else { while (ob_get_level()) ob_end_flush(); flush(); }

// Email notification (best effort). Many shared hosts disable mail(); calling it then is a fatal error,
// which used to turn the first submit into a 500 even though the lead had been stored.
$disabled = array_map('trim', explode(',', strtolower((string)ini_get('disable_functions'))));
if (function_exists('mail') && !in_array('mail', $disabled, true)) {
  try {
    $lines = [];
    foreach (['name', 'email', 'phone', 'company', 'country', 'service', 'package', 'budget', 'timeline', 'source', 'page'] as $k) if ($lead[$k] !== '') $lines[] = ucfirst($k) . ': ' . $lead[$k];
    if (!empty($lead['estimate']['total'])) $lines[] = 'Estimate: $' . $lead['estimate']['total'];
    $lines[] = ''; $lines[] = $lead['message'];
    $host = preg_replace('/[^a-z0-9.\-]/i', '', $_SERVER['HTTP_HOST'] ?? 'nexolioit.com');
    $headers = "From: Nexolio IT Leads <no-reply@$host>\r\nContent-Type: text/plain; charset=utf-8";
    if ($lead['email']) $headers .= "\r\nReply-To: " . $lead['email'];
    $subject = 'New lead: ' . ($lead['name'] ?: $lead['email'] ?: $lead['phone']) . ($lead['service'] ? ' - ' . $lead['service'] : '');
    @mail(NX_NOTIFY_EMAIL, '=?UTF-8?B?' . base64_encode($subject) . '?=', implode("\n", $lines), $headers);
  } catch (\Throwable $e) { /* never affects the visitor */ }
}
exit;
