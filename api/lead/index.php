<?php
/* Заглушка-напоминание: обработчик форм появится на сервере (п. 6 ТЗ).
   Принимает POST из форм сайта, проверяет honeypot и скорость отправки,
   отправляет письмо на zakaz@intelteh22.ru через SMTP заказчика.
   Пример реализации на PHP см. в README сайта. */
http_response_code(501);
header('Content-Type: application/json; charset=utf-8');
echo json_encode(['ok' => false, 'error' => 'handler not deployed'], JSON_UNESCAPED_UNICODE);
