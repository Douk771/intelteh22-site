<?php
/**
 * Обработчик заявок сайта ООО «Интелтех» (п. 6, п. 8 ТЗ 1.3).
 *
 * Принимает POST из форм сайта, отсекает спам (honeypot, слишком быстрая
 * отправка, ссылки в тексте, лимит с одного IP), отправляет письмо на
 * zakaz@intelteh22.ru через SMTP сервера заказчика. Параметры SMTP
 * (порт 465/587, логин, пароль приложения) передаёт специалист заказчика
 * перед запуском и подставляется ниже в конфиг.
 *
 * Ответ: JSON {"ok": true} или {"ok": false, "error": "..."}.
 * Каждая заявка дублируется в файл-лог (резерв, если SMTP недоступен).
 */

declare(strict_types=1);

if (!function_exists('str_starts_with')) {
    function str_starts_with(string $haystack, string $needle): bool
    {
        return $needle === '' || strpos($haystack, $needle) === 0;
    }
}

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'method']);
    exit;
}

/* ---------------- Конфигурация (заполняется при деплое) ---------------- */

const SMTP_HOST = 'mail.intelteh22.ru';   // сервер исходящей почты заказчика
const SMTP_PORT = 465;                    // 465 (ssl) или 587 (starttls)
const SMTP_USER = 'site@intelteh22.ru';   // ящик для отправки (создаёт специалист заказчика)
const SMTP_PASS = 'CHANGE_ME';            // пароль этого ящика
const MAIL_TO   = 'zakaz@intelteh22.ru';  // куда приходят заявки
const MAIL_FROM_NAME = 'Сайт Интелтех';
const LEAD_LOG_DIR = __DIR__ . '/../leads'; // резервный лог заявок

/* ---------------- Антиспам ---------------- */

// 1. Honeypot: люди не видят поле «Компания», боты заполняют.
if (!empty($_POST['company'])) {
    echo json_encode(['ok' => true]); // обмануть бота
    exit;
}

// 2. Слишком быстрая отправка: форма заполнена быстрее, чем за 3 секунды.
$started = (int)($_POST['form_started'] ?? 0);
if ($started > 0 && (int)(microtime(true) * 1000) - $started < 3000) {
    echo json_encode(['ok' => true]);
    exit;
}

// 3. Ссылки в тексте — признак автоматической рассылки.
foreach (['comment', 'name', 'vehicles'] as $field) {
    if (preg_match('~https?://|www\.~i', (string)($_POST[$field] ?? ''))) {
        echo json_encode(['ok' => true]);
        exit;
    }
}

// 4. Лимит: не более 5 заявок с одного IP за 10 минут.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/intelteh-leads-' . md5($ip);
$times = [];
if (is_file($rateFile)) {
    $times = array_filter(array_map('floatval', (array)json_decode((string)file_get_contents($rateFile), true)), function ($t) {
        return $t > microtime(true) - 600;
    });
}
if (count($times) >= 5) {
    http_response_code(429);
    echo json_encode(['ok' => false, 'error' => 'rate limit']);
    exit;
}
$times[] = microtime(true);
@file_put_contents($rateFile, json_encode($times));

/* ---------------- Сбор данных ---------------- */

$fields = [
    'name'      => trim((string)($_POST['name'] ?? '')),
    'phone'     => trim((string)($_POST['phone'] ?? '')),
    'direction' => trim((string)($_POST['direction'] ?? '')),
    'vehicles'  => trim((string)($_POST['vehicles'] ?? '')),
    'comment'   => trim((string)($_POST['comment'] ?? '')),
    'page'      => trim((string)($_POST['page'] ?? '')),
];
$utm = [];
foreach (['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as $key) {
    if (!empty($_POST[$key])) {
        $utm[$key] = trim((string)$_POST[$key]);
    }
}

if ($fields['phone'] === '') {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'phone required']);
    exit;
}

// Резервная копия заявки в файл (при любых проблемах с почтой ничего не теряется).
if (!is_dir(LEAD_LOG_DIR)) {
    @mkdir(LEAD_LOG_DIR, 0750, true);
}
@file_put_contents(
    LEAD_LOG_DIR . '/leads.log',
    json_encode(['at' => date('c'), 'ip' => $ip] + $fields + ['utm' => $utm], JSON_UNESCAPED_UNICODE) . "\n",
    FILE_APPEND
);

/* ---------------- Письмо ---------------- */

$directions = [
    'nagruzka-na-os' => 'Нагрузка на ось', 'dopog' => 'ДОПОГ под ключ',
    'monitoring' => 'Мониторинг и контроль топлива', 'takhografiya' => 'Тахография и карты',
    'passazhirskie-perevozki' => 'Пассажирские перевозки', 'agro-i-bespilotniki' => 'Агро и беспилотники',
    'izmeneniya-konstrukcii' => 'Изменения в конструкции ТС', 'nestandartnye-zadachi' => 'Нестандартная задача',
    'uchebnyj-centr' => 'Учебный центр',
];
$direction = $directions[$fields['direction']] ?? ($fields['direction'] !== '' ? $fields['direction'] : 'Не указано');

$lines = [
    'Новая заявка с сайта intelteh22.ru',
    '',
    'Имя: ' . ($fields['name'] !== '' ? $fields['name'] : '—'),
    'Телефон: ' . $fields['phone'],
    'Направление: ' . $direction,
    'Количество и тип ТС: ' . ($fields['vehicles'] !== '' ? $fields['vehicles'] : '—'),
    'Комментарий: ' . ($fields['comment'] !== '' ? $fields['comment'] : '—'),
    '',
    'Страница-источник: ' . ($fields['page'] !== '' ? $fields['page'] : '—'),
];
if ($utm) {
    $lines[] = 'UTM-метки:';
    foreach ($utm as $key => $value) {
        $lines[] = '  ' . $key . '=' . $value;
    }
}
$body = implode("\r\n", $lines);
$subject = 'Заявка с сайта: ' . $direction;

$sent = smtpSend(MAIL_TO, $subject, $body);

if (!$sent) {
    // Письмо не ушло, но заявка сохранена в leads.log — обработать вручную.
    http_response_code(202);
    echo json_encode(['ok' => true, 'delivered' => false]);
    exit;
}
echo json_encode(['ok' => true, 'delivered' => true]);

/* ---------------- Минимальный SMTP-клиент ---------------- */

function smtpSend(string $to, string $subject, string $body): bool
{
    $remote = SMTP_PORT === 465
        ? 'ssl://' . SMTP_HOST . ':465'
        : 'tcp://' . SMTP_HOST . ':' . SMTP_PORT; // 587 — STARTTLS ниже

    $fp = @stream_socket_client($remote, $errno, $errstr, 10);
    if (!$fp) {
        return false;
    }
    stream_set_timeout($fp, 10);

    $read = function () use ($fp): string {
        $data = '';
        while (($line = fgets($fp, 515)) !== false) {
            $data .= $line;
            if (isset($line[3]) && $line[3] === ' ') {
                break;
            }
        }
        return $data;
    };
    $cmd = function (string $command, ?string $expect = null) use ($fp, $read): bool {
        fwrite($fp, $command . "\r\n");
        $response = $read();
        return $expect === null || strpos($response, $expect) === 0;
    };

    if (!str_starts_with($read(), '220')) {
        fclose($fp);
        return false;
    }
    if (!cmd('EHLO intelteh22.ru', '250')) {
        fclose($fp);
        return false;
    }
    if (SMTP_PORT === 587) {
        if (!cmd('STARTTLS', '220') || !stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
            fclose($fp);
            return false;
        }
        if (!cmd('EHLO intelteh22.ru', '250')) {
            fclose($fp);
            return false;
        }
    }
    if (!cmd('AUTH LOGIN', '334') ||
        !cmd(base64_encode(SMTP_USER), '334') ||
        !cmd(base64_encode(SMTP_PASS), '235')) {
        fclose($fp);
        return false;
    }

    $headers = implode("\r\n", [
        'From: =?UTF-8?B?' . base64_encode(MAIL_FROM_NAME) . '?= <' . SMTP_USER . '>',
        'To: <' . $to . '>',
        'Subject: =?UTF-8?B?' . base64_encode($subject) . '?=',
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: 8bit',
        'X-Originating-IP: ' . ($_SERVER['REMOTE_ADDR'] ?? ''),
    ]);

    $ok = cmd('MAIL FROM:<' . SMTP_USER . '>', '250')
        && cmd('RCPT TO:<' . $to . '>', '250')
        && cmd('DATA', '354');
    if ($ok) {
        fwrite($fp, $headers . "\r\n\r\n" . $body . "\r\n.\r\n");
        $ok = str_starts_with($read(), '250');
    }
    cmd('QUIT');
    fclose($fp);
    return $ok;
}
