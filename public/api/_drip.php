<?php
// Visitor emails: instant confirmation after a form, the free checklist, and the three follow-up emails.
// Needs _lib.php and _mail.php. Subscribers live in nexolio-data/subscribers.json.
if (!defined('NX')) { http_response_code(404); exit; }

const NX_SITE = 'https://nexolioit.com';

function nx_h($s): string { return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8'); }

/** The same branded frame for every visitor email. $foot can hold an unsubscribe link. */
function nx_frame(string $kicker, string $title, string $inner, string $foot = ''): string {
  return '<div style="background:#f5f6fa;padding:24px;font-family:Arial,Helvetica,sans-serif"><div style="max-width:600px;margin:0 auto;background:#fff;border-radius:10px;overflow:hidden;border:1px solid #e8e6f0">'
    . '<div style="padding:24px;background:linear-gradient(120deg,#2e0e6e,#6a3df0);color:#fff"><p style="margin:0;font-size:12px;letter-spacing:.1em;text-transform:uppercase;opacity:.75">' . nx_h($kicker) . '</p><p style="margin:8px 0 0;font-size:22px">' . nx_h($title) . '</p></div>'
    . '<div style="padding:24px;color:#333;font-size:15px;line-height:1.6">' . $inner . '</div>'
    . '<div style="padding:16px 24px;border-top:1px solid #eee;font-size:12px;color:#999">Nexolio IT · Mirpur 12, Pallabi, Dhaka 1216, Bangladesh' . ($foot ? ' · ' . $foot : '') . '</div></div></div>';
}
function nx_btn(string $href, string $label, string $bg = '#6a3df0'): string {
  return '<a href="' . nx_h($href) . '" style="display:inline-block;margin:6px 6px 0 0;padding:12px 20px;border-radius:999px;background:' . $bg . ';color:#fff;text-decoration:none">' . nx_h($label) . '</a>';
}

/** The most relevant real case study for what the person asked about. */
function nx_case_for(array $lead): array {
  $t = strtolower(($lead['service'] ?? '') . ' ' . ($lead['message'] ?? '') . ' ' . ($lead['source'] ?? '') . ' ' . ($lead['page'] ?? ''));
  $map = [
    ['/lms|learning|course|school|training|nurs|student/', 'vuy', 'Virtual University of Yahweh', 'a complete online school with admin, teacher, student and parent portals'],
    ['/tutor|booking|appointment|schedul/', 'monty-tutor', 'Monty Tutor', 'a tutoring brand with packages and online booking'],
    ['/shop|store|commerce|carpet|product|fashion/', 'mega-carpets', 'Mega Carpets', 'a flooring retailer storefront with in-home measure booking'],
    ['/escrow|fintech|payment|marketplace|saas|app/', 'midpoint', 'Midpoint', 'a secure escrow platform for social-commerce deals'],
    ['/ai|chatbot|automation|data|trend/', 'tiktokslang', 'TiktokSlang', 'a trend intelligence platform for creators and SEO teams'],
  ];
  foreach ($map as [$re, $slug, $name, $what]) if (preg_match($re, $t)) return [$slug, $name, $what];
  return ['fluidstream', 'Fluidstream', 'a technical B2B platform for an industrial energy company'];
}

/** Instant confirmation for every enquiry: what happens next, the booking link and one case study. */
function nx_send_confirm(array $lead): void {
  if (!filter_var($lead['email'] ?? '', FILTER_VALIDATE_EMAIL)) return;
  $c = nx_smtp_config(); if (!$c) return;
  [$slug, $cname, $what] = nx_case_for($lead);
  $first = $lead['name'] ? ' ' . nx_h(explode(' ', $lead['name'])[0]) : '';
  $booked = !empty($lead['extra']['Call booked']);
  $inner = '<p style="margin:0">Hi' . $first . ', thanks for your enquiry. We have it, and a senior engineer is reading it now.</p>'
    . '<p style="margin:18px 0 6px;color:#111">What happens next</p><ol style="margin:0;padding-left:20px">'
    . '<li>Within 24 hours you get a reply with questions or a first fixed-price proposal.</li>'
    . '<li>' . ($booked ? 'Your call is booked: ' . nx_h($lead['extra']['Call booked']) . '.' : 'A free 30-minute call to agree the scope. Pick a time that suits you with the button below.') . '</li>'
    . '<li>A written proposal with a fixed price, milestones and a launch date. You own all the code.</li></ol>'
    . '<p style="margin:18px 0 0">' . ($booked ? '' : nx_btn(NX_SITE . '/thank-you#book', 'Book your free call')) . nx_btn('https://wa.me/8801978675507', 'WhatsApp us', '#25d366') . '</p>'
    . '<p style="margin:22px 0 6px;color:#111">A project like yours</p><p style="margin:0">' . nx_h($cname) . ': ' . nx_h($what) . '. <a href="' . NX_SITE . '/work/' . $slug . '" style="color:#6a3df0">Read the case study</a></p>';
  $text = "Hi, thanks for your enquiry to Nexolio IT.\n\nWhat happens next:\n1. Within 24 hours you get a reply or a first fixed-price proposal.\n2. A free 30-minute call: " . NX_SITE . "/thank-you#book\n3. A written fixed-price proposal with a launch date.\n\nA project like yours: $cname, " . NX_SITE . "/work/$slug";
  nx_smtp_send($c, $lead['email'], 'We have your enquiry: here is what happens next', nx_frame('Nexolio IT', 'Thanks, we have your request', $inner), $text, $c['to'] ?? NX_NOTIFY_EMAIL);
}

/** Project brief builder: email the visitor their clean brief. */
function nx_send_brief(array $lead): void {
  if (!filter_var($lead['email'] ?? '', FILTER_VALIDATE_EMAIL)) return;
  $c = nx_smtp_config(); if (!$c) return;
  $rows = ''; $text = "Your project brief\n\n";
  foreach (($lead['extra'] ?? []) as $q => $a) {
    if ($q === 'How they found us') continue;
    $a = trim((string)$a) !== '' ? (string)$a : 'Not decided yet';
    $rows .= '<tr><td style="padding:10px 0;border-bottom:1px solid #eee;color:#666;vertical-align:top;width:42%">' . nx_h($q) . '</td><td style="padding:10px 0 10px 14px;border-bottom:1px solid #eee;color:#111">' . nl2br(nx_h($a)) . '</td></tr>';
    $text .= "$q\n$a\n\n";
  }
  $first = !empty($lead['name']) ? ' ' . nx_h(explode(' ', $lead['name'])[0]) : '';
  $inner = '<p style="margin:0">Hi' . $first . ', here is your project brief. Forward it to any developer so every quote prices the same scope.</p>'
    . '<table style="width:100%;margin:18px 0;border-collapse:collapse;font-size:14px">' . $rows . '</table>'
    . '<p style="margin:0">Want our fixed price for it? Reply to this email and we answer within 24 hours.</p>'
    . '<p style="margin:18px 0 0">' . nx_btn(NX_SITE . '/thank-you#book', 'Book a free call') . '</p>';
  nx_smtp_send($c, $lead['email'], 'Your project brief', nx_frame('Nexolio IT', 'Your project brief', $inner), $text . "Fixed price within 24 hours: reply to this email.", $c['to'] ?? NX_NOTIFY_EMAIL);
}

/** "Email me this page": send the visitor the link they asked for. */
function nx_send_page_link(array $lead): void {
  if (!filter_var($lead['email'] ?? '', FILTER_VALIDATE_EMAIL)) return;
  $c = nx_smtp_config(); if (!$c) return;
  $url = (string)($lead['extra']['Page link'] ?? '');
  if (strpos($url, NX_SITE . '/') !== 0 && $url !== NX_SITE) $url = NX_SITE;   // only ever link to our own site
  $title = preg_replace('/\s*\|\s*Nexolio IT$/', '', (string)($lead['extra']['Page title'] ?? 'Nexolio IT'));
  $inner = '<p style="margin:0">Here is the page you saved on your phone, ready to read on a bigger screen.</p>'
    . '<p style="margin:18px 0 6px;color:#111;font-size:17px">' . nx_h($title) . '</p>'
    . '<p style="margin:0 0 18px"><a href="' . nx_h($url) . '" style="color:#6a3df0">' . nx_h($url) . '</a></p>'
    . '<p style="margin:0">' . nx_btn($url, 'Open the page') . '</p>'
    . '<p style="margin:22px 0 0">Questions about your project? Reply to this email or message us on WhatsApp. We reply with a fixed price within 24 hours.</p>';
  nx_smtp_send($c, $lead['email'], 'Your saved page: ' . $title, nx_frame('Nexolio IT', 'Your saved page', $inner), "Your saved page: $title\n$url", $c['to'] ?? NX_NOTIFY_EMAIL);
}

function nx_checklists(): array {
  static $all = null;
  if ($all === null) { $all = json_decode((string)@file_get_contents(__DIR__ . '/_checklists.json'), true) ?: []; }
  return $all;
}

/** Sign up for a checklist: send it now and queue the three follow-ups. */
function nx_subscribe(array $lead, string $id): void {
  $list = nx_checklists()[$id] ?? null;
  if (!$list || !filter_var($lead['email'] ?? '', FILTER_VALIDATE_EMAIL)) return;
  $email = strtolower($lead['email']);
  $sub = null;
  nx_update('subscribers', function (&$d) use ($email, $id, $lead, &$sub) {
    foreach ($d as $s) if ($s['email'] === $email && $s['list'] === $id) { $sub = false; return; }
    $sub = ['email' => $email, 'name' => $lead['name'] ?? '', 'list' => $id, 'step' => 0, 'created' => gmdate('c'), 'token' => bin2hex(random_bytes(12)), 'unsub' => false];
    array_unshift($d, $sub);
  });
  if (!$sub) return;
  nx_send_checklist($sub, $list);
}

function nx_unsub_link(array $s): string { return '<a href="' . NX_SITE . '/api/unsub.php?t=' . $s['token'] . '" style="color:#999">Unsubscribe</a>'; }

function nx_send_checklist(array $s, array $list): void {
  $c = nx_smtp_config(); if (!$c) return;
  $first = $s['name'] ? ' ' . nx_h(explode(' ', $s['name'])[0]) : '';
  $inner = '<p style="margin:0">Hi' . $first . ', here is your ' . nx_h($list['title']) . '. Go through it with your team before you ask anyone for a quote.</p>';
  $text = $list['title'] . "\n\n";
  foreach ($list['sections'] as $sec) {
    $inner .= '<p style="margin:20px 0 6px;color:#111">' . nx_h($sec['h']) . '</p><ul style="margin:0;padding-left:20px">';
    $text .= strtoupper($sec['h']) . "\n";
    foreach ($sec['items'] as $it) { $inner .= '<li style="margin:3px 0">' . nx_h($it) . '</li>'; $text .= "[ ] $it\n"; }
    $inner .= '</ul>'; $text .= "\n";
  }
  $inner .= '<p style="margin:22px 0 0">Done the list? Send it to us and we will reply with a fixed price within 24 hours.</p><p>' . nx_btn(NX_SITE . '/solutions/' . $list['sol'] . '#start', 'Get my fixed price') . '</p>';
  nx_smtp_send($c, $s['email'], 'Your ' . $list['title'], nx_frame('Free checklist', $list['title'], $inner, nx_unsub_link($s)), $text, $c['to'] ?? NX_NOTIFY_EMAIL);
}

/** Send any follow-up email that is due. Run daily (deploy.sh calls it after each deploy). */
function nx_drip_run(): int {
  $c = nx_smtp_config(); if (!$c) return 0;
  $due = [];
  nx_update('subscribers', function (&$d) use (&$due) {
    foreach ($d as &$s) {
      if ($s['unsub'] || $s['step'] >= 3) continue;
      $list = nx_checklists()[$s['list']] ?? null; if (!$list) continue;
      $mail = $list['emails'][$s['step']] ?? null; if (!$mail) continue;
      if (time() < strtotime($s['created']) + (int)$mail['day'] * 86400) continue;
      $due[] = [$s, $list, $mail]; $s['step']++;
    }
  });
  foreach ($due as [$s, $list, $mail]) {
    $first = $s['name'] ? explode(' ', $s['name'])[0] : '';
    $paras = array_map(fn($p) => '<p style="margin:0 0 14px">' . nx_h($p) . '</p>', (array)$mail['body']);
    if ($first) $paras[0] = preg_replace('/^<p style="margin:0 0 14px">Hi,/', '<p style="margin:0 0 14px">Hi ' . nx_h($first) . ',', $paras[0]);
    $inner = implode('', $paras) . '<p style="margin:8px 0 0">' . nx_btn(NX_SITE . '/solutions/' . $list['sol'] . '#start', 'Get my fixed price') . '</p>';
    $text = implode("\n\n", (array)$mail['body']) . "\n\nUnsubscribe: " . NX_SITE . '/api/unsub.php?t=' . $s['token'];
    nx_smtp_send($c, $s['email'], $mail['subject'], nx_frame($list['title'], $mail['subject'], $inner, nx_unsub_link($s)), $text, $c['to'] ?? NX_NOTIFY_EMAIL);
  }
  return count($due);
}
