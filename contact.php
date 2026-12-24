<?php
/**
 * fasthost.hk — contact form handler
 * Receives the form on contact.html and emails it to sales@fasthost.hk.
 * Returns JSON: {"ok":true} or {"ok":false,"code":"..."}.
 *
 * SETUP (Plesk):
 *  1. Upload this file next to contact.html.
 *  2. Create the mailbox noreply@fasthost.hk in Plesk (Mail) — used as the sender
 *     so SPF/DKIM pass. Replies go to the visitor via Reply-To.
 *  3. PHP 7.4+ with mail() enabled (Plesk default uses the local Postfix/sendmail).
 *  4. Submit a test message from the live site and check sales@ (and spam folder).
 */

// ---------- Settings ----------
const TO_EMAIL      = 'sales@fasthost.hk';
const FROM_EMAIL    = 'noreply@fasthost.hk';
const FROM_NAME     = 'fasthost.hk website';
const MIN_SECONDS   = 3;    // reject forms submitted faster than this (bots)
const RATE_LIMIT    = 5;    // max messages per IP ...
const RATE_WINDOW   = 3600; // ... per this many seconds
const ALLOWED_TOPICS = ['Pre-sales question','Migration help','Custom / enterprise plan','Press / partnership','Something else'];
// ------------------------------

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function out($ok, $code = null, $http = 200) {
  http_response_code($http);
  echo json_encode($ok ? ['ok' => true] : ['ok' => false, 'code' => $code]);
  exit;
}
function clean($v, $max) {
  $v = trim((string)$v);
  $v = str_replace(["\r", "\0"], '', $v);
  return mb_substr($v, 0, $max, 'UTF-8');
}
function oneline($v) { return preg_replace('/[\r\n\t]+/', ' ', $v); }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') out(false, 'method', 405);

// Same-site check (blocks other websites posting to this script)
$origin = $_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? '');
if ($origin !== '') {
  $host = parse_url($origin, PHP_URL_HOST);
  if ($host && strcasecmp($host, $_SERVER['HTTP_HOST'] ?? '') !== 0) out(false, 'origin', 403);
}

// Honeypot: real visitors never see or fill this field
if (!empty($_POST['website'])) out(true); // pretend success, send nothing

// Too-fast submit (bots)
$t = (int)($_POST['t'] ?? 0);
if ($t > 0 && (time() * 1000 - $t) < MIN_SECONDS * 1000) out(false, 'fast', 429);

// Per-IP rate limit (simple file store in the system temp dir)
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$store = sys_get_temp_dir() . '/fh_contact_' . md5($ip);
$hits = [];
if (is_file($store)) $hits = array_filter(array_map('intval', explode(',', (string)@file_get_contents($store))), function ($h) { return $h > time() - RATE_WINDOW; });
if (count($hits) >= RATE_LIMIT) out(false, 'rate', 429);

// Fields
$name    = oneline(clean($_POST['name'] ?? '', 100));
$email   = oneline(clean($_POST['email'] ?? '', 150));
$topic   = oneline(clean($_POST['topic'] ?? '', 60));
$hostOld = oneline(clean($_POST['host'] ?? '', 100));
$message = clean($_POST['message'] ?? '', 5000);

if ($name === '' || $email === '' || $message === '') out(false, 'missing', 422);
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) out(false, 'email', 422);
if (!in_array($topic, ALLOWED_TOPICS, true)) $topic = 'Something else';

// Build email
$subject = '[fasthost.hk] ' . $topic . ' — ' . $name;
$body  = "New message from the fasthost.hk contact form\n";
$body .= str_repeat('-', 48) . "\n";
$body .= "Name:         $name\n";
$body .= "Email:        $email\n";
$body .= "Topic:        $topic\n";
$body .= "Current host: " . ($hostOld !== '' ? $hostOld : '—') . "\n";
$body .= str_repeat('-', 48) . "\n\n";
$body .= $message . "\n\n";
$body .= str_repeat('-', 48) . "\n";
$body .= 'Sent: ' . gmdate('Y-m-d H:i') . " UTC · IP: $ip\n";
$body .= 'Page language: ' . oneline(clean($_SERVER['HTTP_ACCEPT_LANGUAGE'] ?? '', 60)) . "\n";

$encSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
$encFrom    = '=?UTF-8?B?' . base64_encode(FROM_NAME) . '?=';
$encName    = '=?UTF-8?B?' . base64_encode($name) . '?=';
$headers = [
  'From: ' . $encFrom . ' <' . FROM_EMAIL . '>',
  'Reply-To: ' . $encName . ' <' . $email . '>',
  'MIME-Version: 1.0',
  'Content-Type: text/plain; charset=UTF-8',
  'Content-Transfer-Encoding: 8bit',
  'X-Mailer: fasthost-contact',
];

$sent = @mail(TO_EMAIL, $encSubject, $body, implode("\r\n", $headers), '-f' . FROM_EMAIL);
if (!$sent) out(false, 'send', 500);

$hits[] = time();
@file_put_contents($store, implode(',', $hits), LOCK_EX);
out(true);
