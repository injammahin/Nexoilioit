<?php
// Lead notification email over SMTP (Brevo or any provider). Settings live in nexolio-data/smtp.json
// (outside public_html, never in git):
// {"host":"smtp-relay.brevo.com","port":587,"user":"...@smtp-brevo.com","pass":"xsmtpsib-...","from":"nexolioit@gmail.com","to":"nexolioit@gmail.com"}
if (!defined('NX')) { http_response_code(404); exit; }

function nx_smtp_config(): ?array {
  $f = nx_dir() . '/smtp.json';
  if (!is_file($f)) return null;
  $c = json_decode((string)file_get_contents($f), true);
  return (is_array($c) && !empty($c['host']) && !empty($c['user']) && !empty($c['pass']) && !empty($c['from'])) ? $c : null;
}

/** Remember the last send result so /admin can show whether email alerts work. */
function nx_mail_status(bool $ok, string $info): void {
  @file_put_contents(nx_dir() . '/mail-status.json', json_encode(['ok' => $ok, 'info' => mb_substr($info, 0, 300), 'at' => gmdate('c')]), LOCK_EX);
}

/** Minimal SMTP client: STARTTLS (587/2525) or implicit TLS (465), AUTH LOGIN. Returns '' on success, else the error. */
function nx_smtp_send(array $c, string $to, string $subject, string $html, string $text, string $replyTo = ''): string {
  $host = $c['host'];
  $ports = array_values(array_unique(array_merge([(int)($c['port'] ?? 587)], [587, 2525, 465])));
  $err = '';
  foreach ($ports as $port) {
    $err = nx_smtp_try($c, $host, $port, $to, $subject, $html, $text, $replyTo);
    if ($err === '') return '';
    if (strpos($err, 'connect') === false) return $err; // connected but refused: another port will not help
  }
  return $err;
}

function nx_smtp_try(array $c, string $host, int $port, string $to, string $subject, string $html, string $text, string $replyTo): string {
  $ssl = $port === 465;
  $ctx = stream_context_create(['ssl' => ['peer_name' => $host, 'verify_peer' => true, 'verify_peer_name' => true]]);
  $fp = @stream_socket_client(($ssl ? 'ssl://' : 'tcp://') . "$host:$port", $no, $msg, 8, STREAM_CLIENT_CONNECT, $ctx);
  if (!$fp) return "connect $host:$port failed: $msg";
  stream_set_timeout($fp, 12);
  $read = function () use ($fp): string {
    $all = '';
    while (($line = fgets($fp, 1024)) !== false) { $all .= $line; if (strlen($line) < 4 || $line[3] === ' ') break; }
    return $all;
  };
  $cmd = function (string $line, string $expect) use ($fp, $read): string {
    if ($line !== '') fwrite($fp, $line . "\r\n");
    $r = $read();
    return strncmp($r, $expect, strlen($expect)) === 0 ? '' : (trim($r) ?: 'no reply');
  };
  $fail = function (string $step, string $why) use ($fp): string { @fwrite($fp, "QUIT\r\n"); fclose($fp); return "$step: $why"; };
  $ehlo = 'nexolioit.com';
  if (($e = $cmd('', '220')) !== '') return $fail('greeting', $e);
  if (($e = $cmd("EHLO $ehlo", '250')) !== '') return $fail('EHLO', $e);
  if (!$ssl) {
    if (($e = $cmd('STARTTLS', '220')) !== '') return $fail('STARTTLS', $e);
    $method = STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT | (defined('STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT') ? STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT : 0);
    if (!@stream_socket_enable_crypto($fp, true, $method)) return $fail('TLS', 'handshake failed');
    if (($e = $cmd("EHLO $ehlo", '250')) !== '') return $fail('EHLO', $e);
  }
  if (($e = $cmd('AUTH LOGIN', '334')) !== '') return $fail('AUTH', $e);
  if (($e = $cmd(base64_encode($c['user']), '334')) !== '') return $fail('AUTH user', $e);
  if (($e = $cmd(base64_encode($c['pass']), '235')) !== '') return $fail('AUTH password', $e);
  if (($e = $cmd('MAIL FROM:<' . $c['from'] . '>', '250')) !== '') return $fail('MAIL FROM', $e);
  if (($e = $cmd("RCPT TO:<$to>", '250')) !== '') return $fail('RCPT TO', $e);
  if (($e = $cmd('DATA', '354')) !== '') return $fail('DATA', $e);

  $b = 'nx' . bin2hex(random_bytes(8));
  $enc = fn($s) => '=?UTF-8?B?' . base64_encode($s) . '?=';
  $headers = [
    'Date: ' . date('r'),
    'From: ' . $enc('Nexolio IT Leads') . ' <' . $c['from'] . '>',
    "To: <$to>",
    'Subject: ' . $enc($subject),
    'Message-ID: <' . bin2hex(random_bytes(12)) . '@nexolioit.com>',
    'MIME-Version: 1.0',
    "Content-Type: multipart/alternative; boundary=\"$b\"",
  ];
  if ($replyTo !== '' && filter_var($replyTo, FILTER_VALIDATE_EMAIL)) $headers[] = "Reply-To: <$replyTo>";
  $body = implode("\r\n", $headers) . "\r\n\r\n"
    . "--$b\r\nContent-Type: text/plain; charset=utf-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($text)) . "\r\n"
    . "--$b\r\nContent-Type: text/html; charset=utf-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($html)) . "\r\n"
    . "--$b--\r\n";
  $body = preg_replace('/^\./m', '..', $body); // SMTP dot-stuffing
  fwrite($fp, $body . "\r\n.\r\n");
  if (($e = $cmd('', '250')) !== '') return $fail('send', $e);
  @fwrite($fp, "QUIT\r\n"); fclose($fp);
  return '';
}

/** Branded HTML + plain-text email with every field of the lead. */
function nx_lead_email(array $lead): array {
  $h = fn($s) => htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8');
  $show = function ($v) { if (is_array($v)) { $o = []; foreach ($v as $k => $x) { if ($x === '' || $x === null || $x === [] ) continue; $o[] = is_int($k) ? (is_array($x) ? json_encode($x) : $x) : "$k: " . (is_array($x) ? json_encode($x) : $x); } return implode(', ', $o); } return (string)$v; };
  $country = $lead['country'] ?: ($lead['geo'] ? $lead['geo'] . ' (by location)' : '');
  $est = $lead['estimate'] ?? null;
  $estLine = is_array($est) ? (!empty($est['low']) ? '$' . number_format($est['low']) . ' to $' . number_format($est['high']) : (!empty($est['monthly']) ? '$' . number_format($est['monthly']) . '/month' : '')) : '';
  $rows = [['Name', $lead['name']], ['Email', $lead['email']], ['WhatsApp / phone', $lead['phone']], ['Company', $lead['company']], ['Country', $country],
    ['Service', $lead['service']], ['Package', $lead['package']], ['Budget', $lead['budget']], ['Timeline', $lead['timeline']], ['Estimate', $estLine], ['Form', $lead['source']], ['Page', $lead['page']], ['Came from', $lead['referrer']]];
  foreach (($lead['extra'] ?? []) as $k => $v) $rows[] = [ucfirst(str_replace(['_', '-'], ' ', (string)$k)), $show($v)];
  if (is_array($est)) foreach ($est as $k => $v) if (!in_array($k, ['low', 'high', 'monthly', 'total', 'type'], true)) $rows[] = ['Estimate ' . $k, $show($v)];
  foreach (($lead['utm'] ?? []) as $k => $v) if ($v) $rows[] = [$k, $v];
  $rows = array_values(array_filter($rows, fn($r) => trim((string)$r[1]) !== ''));

  $wa = preg_replace('/\D/', '', $lead['phone']);
  $btn = fn($href, $label, $bg) => "<a href=\"" . $h($href) . "\" style=\"display:inline-block;margin:0 8px 8px 0;padding:11px 18px;border-radius:999px;background:$bg;color:#fff;text-decoration:none;font-size:14px\">$label</a>";
  $buttons = ($lead['email'] ? $btn('mailto:' . $lead['email'] . '?subject=' . rawurlencode('Your project with Nexolio IT'), 'Reply by email', '#6a3df0') : '')
    . ($wa ? $btn("https://wa.me/$wa", 'WhatsApp', '#16a34a') : '')
    . $btn('https://nexolioit.com/admin', 'Open in dashboard', '#0a2540');
  $tr = '';
  foreach ($rows as [$k, $v]) $tr .= '<tr><td style="padding:9px 12px;border-top:1px solid #eef0f5;color:#6b7280;font-size:13px;width:150px;vertical-align:top">' . $h($k) . '</td><td style="padding:9px 12px;border-top:1px solid #eef0f5;color:#0a2540;font-size:14px">' . nl2br($h($v)) . '</td></tr>';
  $msg = $lead['message'] !== '' ? '<p style="margin:18px 0 6px;color:#6b7280;font-size:12px;letter-spacing:.08em;text-transform:uppercase">Message</p><div style="padding:14px 16px;border-left:3px solid #6a3df0;background:#faf8ff;border-radius:0 8px 8px 0;color:#0a2540;font-size:15px;line-height:1.55">' . nl2br($h($lead['message'])) . '</div>' : '';
  $title = $lead['name'] ?: ($lead['email'] ?: $lead['phone']);
  $html = '<!doctype html><html><body style="margin:0;background:#f4f5fa;font-family:Inter,Segoe UI,Arial,sans-serif">'
    . '<div style="max-width:620px;margin:0 auto;padding:24px 14px"><div style="background:#fff;border:1px solid #e6ebf1;border-radius:12px;overflow:hidden">'
    . '<div style="padding:22px 24px;background:linear-gradient(120deg,#2e0e6e,#6a3df0);color:#fff"><p style="margin:0;font-size:12px;letter-spacing:.1em;text-transform:uppercase;opacity:.75">New lead · ' . $h($lead['source']) . '</p>'
    . '<p style="margin:6px 0 0;font-size:22px">' . $h($title) . '</p>' . ($lead['service'] || $lead['package'] ? '<p style="margin:4px 0 0;font-size:14px;opacity:.85">' . $h($lead['package'] ?: $lead['service']) . ($estLine ? ' · ' . $h($estLine) : '') . '</p>' : '') . '</div>'
    . '<div style="padding:20px 24px">' . $buttons . $msg
    . '<table style="width:100%;margin-top:18px;border-collapse:collapse;border:1px solid #eef0f5;border-radius:8px">' . $tr . '</table>'
    . '<p style="margin:18px 0 0;color:#9ca3af;font-size:12px">Received ' . $h(gmdate('j M Y, H:i', strtotime($lead['created']))) . ' UTC · Reply to this email to answer the client directly.</p>'
    . '</div></div></div></body></html>';
  $text = "New lead from nexolioit.com\n\n";
  foreach ($rows as [$k, $v]) $text .= "$k: $v\n";
  if ($lead['message'] !== '') $text .= "\nMessage:\n" . $lead['message'] . "\n";
  $text .= "\nDashboard: https://nexolioit.com/admin\n";
  $call = $lead['extra']['Call booked'] ?? '';
  $subject = ($call ? 'Call booked: ' : 'New lead: ') . $title . ($call ? ' - ' . $call : (($lead['package'] ?: $lead['service']) ? ' - ' . ($lead['package'] ?: $lead['service']) : ''));
  return [$subject, $html, $text];
}

/** Send the notification (SMTP if configured, else PHP mail() when available). Never throws. */
function nx_notify(array $lead): void {
  try {
    [$subject, $html, $text] = nx_lead_email($lead);
    $c = nx_smtp_config();
    if ($c) {
      $to = $c['to'] ?? NX_NOTIFY_EMAIL;
      $err = nx_smtp_send($c, $to, $subject, $html, $text, $lead['email']);
      nx_mail_status($err === '', $err === '' ? "sent to $to" : $err);
      return;
    }
    $disabled = array_map('trim', explode(',', strtolower((string)ini_get('disable_functions'))));
    if (function_exists('mail') && !in_array('mail', $disabled, true)) {
      $hdr = "From: Nexolio IT Leads <no-reply@nexolioit.com>\r\nContent-Type: text/plain; charset=utf-8" . ($lead['email'] ? "\r\nReply-To: " . $lead['email'] : '');
      $ok = @mail(NX_NOTIFY_EMAIL, '=?UTF-8?B?' . base64_encode($subject) . '?=', $text, $hdr);
      nx_mail_status((bool)$ok, $ok ? 'sent with PHP mail()' : 'PHP mail() failed');
    } else {
      nx_mail_status(false, 'not configured: add nexolio-data/smtp.json');
    }
  } catch (\Throwable $e) { nx_mail_status(false, 'error: ' . $e->getMessage()); }
}

/** "Email me this quote": the visitor's own copy of the estimate they built (sent only for quote forms). */
function nx_send_quote(array $lead): void {
  $est = $lead['estimate'] ?? null;
  if (!is_array($est) || empty($est['low']) || !filter_var($lead['email'], FILTER_VALIDATE_EMAIL)) return;
  $c = nx_smtp_config(); if (!$c) return;
  $h = fn($s) => htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8');
  $money = fn($n) => '$' . number_format((float)$n);
  $rows = '';
  foreach ((array)($est['lines'] ?? []) as $l) if (is_array($l) && count($l) >= 2) $rows .= '<tr><td style="padding:10px 0;border-bottom:1px solid #eee;color:#333">' . $h($l[0]) . '</td><td style="padding:10px 0;border-bottom:1px solid #eee;text-align:right;color:#111">' . $money($l[1]) . '</td></tr>';
  $weeks = is_array($est['weeks'] ?? null) ? $est['weeks'][0] . ' to ' . $est['weeks'][1] . ' weeks' : '';
  $name = $lead['name'] ? ' ' . $h(explode(' ', $lead['name'])[0]) : '';
  $html = '<div style="background:#f5f6fa;padding:24px;font-family:Arial,Helvetica,sans-serif"><div style="max-width:600px;margin:0 auto;background:#fff;border-radius:10px;overflow:hidden;border:1px solid #e8e6f0">'
    . '<div style="padding:24px;background:linear-gradient(120deg,#2e0e6e,#6a3df0);color:#fff"><p style="margin:0;font-size:12px;letter-spacing:.1em;text-transform:uppercase;opacity:.75">Your estimate from Nexolio IT</p><p style="margin:8px 0 0;font-size:22px">' . $h($est['service'] ?? $lead['service']) . '</p></div>'
    . '<div style="padding:24px"><p style="margin:0 0 6px;color:#333">Hi' . $name . ', here is the estimate you built on nexolioit.com.</p>'
    . '<p style="margin:16px 0 4px;font-size:30px;color:#111">' . $money($est['low']) . ' to ' . $money($est['high']) . '</p><p style="margin:0;color:#666">' . $h($weeks) . ' · fixed price after a free 30-minute call</p>'
    . ($rows ? '<table style="width:100%;margin-top:20px;border-collapse:collapse;font-size:14px">' . $rows . '</table>' : '')
    . '<p style="margin:22px 0 0;color:#333">Reply to this email or message us on WhatsApp and a senior engineer will send your exact fixed-price proposal within 24 hours.</p>'
    . '<p style="margin:18px 0 0"><a href="https://wa.me/8801978675507" style="display:inline-block;padding:12px 20px;border-radius:999px;background:#25d366;color:#fff;text-decoration:none">WhatsApp us</a> &nbsp; <a href="https://nexolioit.com/contact" style="display:inline-block;padding:12px 20px;border-radius:999px;background:#6a3df0;color:#fff;text-decoration:none">Get a fixed price in 24 hours</a></p>'
    . '<p style="margin:22px 0 0;font-size:12px;color:#999">Estimate only; your final price is confirmed in writing. Nexolio IT · Mirpur 12, Pallabi, Dhaka, Bangladesh</p></div></div></div>';
  $text = "Your estimate from Nexolio IT\n\n" . ($est['service'] ?? '') . ': ' . $money($est['low']) . ' to ' . $money($est['high']) . " ($weeks)\n\nReply to this email for your fixed-price proposal within 24 hours.\nhttps://nexolioit.com/contact";
  nx_smtp_send($c, $lead['email'], 'Your estimate: ' . ($est['service'] ?? 'project') . ' ' . $money($est['low']) . ' to ' . $money($est['high']), $html, $text, $c['to'] ?? NX_NOTIFY_EMAIL);
}
