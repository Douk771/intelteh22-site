/* Интелтех — общий скрипт сайта: шапка, подвал, меню, модальная форма, отправка заявок.
   Пути к ассетам вычисляются от расположения этого файла. */
(function () {
  'use strict';

  var scriptEl = document.currentScript;
  var ROOT = scriptEl ? scriptEl.src.replace(/assets\/js\/site\.js.*$/, '') : '/';

  var SOLUTIONS = [
    ['nagruzka-na-os', 'Нагрузка на ось'],
    ['dopog', 'ДОПОГ под ключ'],
    ['monitoring', 'Мониторинг и контроль топлива'],
    ['takhografiya', 'Тахография и карты водителя'],
    ['passazhirskie-perevozki', 'Пассажирские перевозки'],
    ['agro-i-bespilotniki', 'Агро и беспилотники'],
    ['izmeneniya-konstrukcii', 'Изменения в конструкции ТС'],
    ['nestandartnye-zadachi', 'Нестандартные задачи']
  ];

  var CATEGORIES = [
    ['takhografy-i-karty', 'Тахографы и карты'],
    ['terminaly-i-datchiki', 'Терминалы мониторинга и датчики'],
    ['nagruzka-na-os-i-davlenie-v-shinakh', 'Нагрузка на ось и давление в шинах'],
    ['oborudovanie-dlya-dopog', 'Оборудование для ДОПОГ'],
    ['videonablyudenie', 'Видеонаблюдение'],
    ['agronavigatsiya-i-avtopilotirovanie', 'Агронавигация и автопилотирование'],
    ['identifikatsiya-bvs', 'Идентификация БВС'],
    ['svyaz-i-avtoinformatory', 'Связь и автоинформаторы']
  ];

  var PHONE = '+7 (3852) 54-94-49';
  var PHONE_TEL = 'tel:+73852549449';
  var MAX_URL = 'https://max.ru/+79628080401';
  var EMAIL = 'zakaz@intelteh22.ru';

  function link(href, text) { return '<li><a href="' + ROOT + href + '">' + text + '</a></li>'; }

  /* ---------- Шапка ---------- */

  var headerHTML =
    '<a class="skip-link" href="#main">Перейти к содержимому</a>' +
    '<header class="header"><div class="container header__inner">' +
    '<a class="header__logo" href="' + ROOT + '" aria-label="Интелтех — на главную">' +
    '<img src="' + ROOT + 'assets/img/logo-300.png" alt="Интелтех" width="300" height="196"></a>' +
    '<nav class="header__nav" aria-label="Основное меню"><ul class="nav-list">' +
    '<li class="nav-item"><button class="nav-link" type="button" data-dropdown-toggle aria-expanded="false" aria-controls="menu-solutions">Решения <span class="nav-caret" aria-hidden="true">▾</span></button>' +
    '<ul class="dropdown" id="menu-solutions" hidden>' +
    SOLUTIONS.map(function (s) { return link('resheniya/' + s[0] + '/', s[1]); }).join('') +
    '<li><a href="' + ROOT + 'resheniya/"><strong>Все решения →</strong></a></li></ul></li>' +
    '<li class="nav-item"><button class="nav-link" type="button" data-dropdown-toggle aria-expanded="false" aria-controls="menu-catalog">Оборудование <span class="nav-caret" aria-hidden="true">▾</span></button>' +
    '<ul class="dropdown" id="menu-catalog" hidden>' +
    CATEGORIES.map(function (c) { return link('oborudovanie/' + c[0] + '/', c[1]); }).join('') +
    '<li><a href="' + ROOT + 'oborudovanie/"><strong>Весь каталог →</strong></a></li></ul></li>' +
    '<li class="nav-item"><a class="nav-link" href="' + ROOT + 'trebovaniya/">Требования государства</a></li>' +
    '<li class="nav-item"><a class="nav-link" href="' + ROOT + 'uchebnyj-centr/">Учебный центр</a></li>' +
    '<li class="nav-item"><a class="nav-link" href="' + ROOT + 'o-kompanii/">О компании</a></li>' +
    '<li class="nav-item"><a class="nav-link" href="' + ROOT + 'poleznoe/">Полезное</a></li>' +
    '<li class="nav-item"><a class="nav-link" href="' + ROOT + 'kontakty/">Контакты</a></li>' +
    '</ul></nav>' +
    '<div class="header__contacts">' +
    '<a class="header__phone" href="' + PHONE_TEL + '">' + PHONE + '</a>' +
    '<button class="btn btn--sm" type="button" data-open-form>Подобрать решение</button></div>' +
    '<a class="header__call-mobile" href="' + PHONE_TEL + '" aria-label="Позвонить: ' + PHONE + '">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg></a>' +
    '<button class="header__burger" type="button" data-open-menu aria-expanded="false" aria-controls="mobile-panel" aria-label="Открыть меню">☰</button>' +
    '</div></header>';

  var mobilePanelHTML =
    '<div class="mobile-panel" id="mobile-panel" hidden>' +
    '<div class="mobile-panel__top">' +
    '<img class="mobile-panel__logo" src="' + ROOT + 'assets/img/logo-300.png" alt="Интелтех" width="300" height="196">' +
    '<button class="header__burger" type="button" data-close-menu aria-label="Закрыть меню">✕</button></div>' +
    '<ul class="mobile-panel__list">' +
    '<li><button class="mobile-panel__summary" type="button" data-sub-toggle aria-expanded="false" aria-controls="mob-solutions">Решения <span aria-hidden="true">▾</span></button>' +
    '<ul class="mobile-sublist" id="mob-solutions" hidden>' +
    SOLUTIONS.map(function (s) { return link('resheniya/' + s[0] + '/', s[1]); }).join('') + '</ul></li>' +
    '<li><button class="mobile-panel__summary" type="button" data-sub-toggle aria-expanded="false" aria-controls="mob-catalog">Оборудование <span aria-hidden="true">▾</span></button>' +
    '<ul class="mobile-sublist" id="mob-catalog" hidden>' +
    CATEGORIES.map(function (c) { return link('oborudovanie/' + c[0] + '/', c[1]); }).join('') + '</ul></li>' +
    '<li><a href="' + ROOT + 'trebovaniya/">Требования государства</a></li>' +
    '<li><a href="' + ROOT + 'uchebnyj-centr/">Учебный центр</a></li>' +
    '<li><a href="' + ROOT + 'o-kompanii/">О компании</a></li>' +
    '<li><a href="' + ROOT + 'poleznoe/">Полезное</a></li>' +
    '<li><a href="' + ROOT + 'kontakty/">Контакты</a></li></ul>' +
    '<div class="mobile-panel__actions">' +
    '<a class="btn btn--ghost" href="' + PHONE_TEL + '">' + PHONE + '</a>' +
    '<div class="hero__messengers">' +
    '<a class="btn btn--secondary btn--sm" style="flex:1" href="' + MAX_URL + '" target="_blank" rel="noopener">MAX</a>' +
    '<a class="btn btn--secondary btn--sm" style="flex:1" href="#" data-telegram-link>Telegram</a></div>' +
    '<button class="btn" type="button" data-open-form data-close-menu>Подобрать решение</button>' +
    '</div></div>';

  var headerHost = document.querySelector('[data-site-header]');
  if (headerHost) headerHost.innerHTML = headerHTML + mobilePanelHTML;

  /* ---------- Подвал ---------- */

  var footerHTML =
    '<footer class="footer"><div class="container">' +
    '<div class="footer__grid"><div>' +
    '<img class="footer__logo" src="' + ROOT + 'assets/img/logo-300.png" alt="Интелтех" width="300" height="196">' +
    '<ul>' +
    '<li>656070, г. Барнаул, Павловский тракт, 313Г, офис 203</li>' +
    '<li><a href="' + PHONE_TEL + '">' + PHONE + '</a></li>' +
    '<li><a href="mailto:' + EMAIL + '">' + EMAIL + '</a></li>' +
    '<li>с 8:00 до 17:00 в рабочие дни</li>' +
    '<li><a href="https://yandex.ru/maps/?text=Барнаул, Павловский тракт, 313Г" target="_blank" rel="noopener">Схема проезда на Яндекс.Картах ↗</a></li>' +
    '</ul></div>' +
    '<div><h3>Решения</h3><ul>' +
    SOLUTIONS.map(function (s) { return link('resheniya/' + s[0] + '/', s[1]); }).join('') + '</ul></div>' +
    '<div><h3>Оборудование</h3><ul>' +
    CATEGORIES.map(function (c) { return link('oborudovanie/' + c[0] + '/', c[1]); }).join('') + '</ul></div>' +
    '<div><h3>Компания и документы</h3><ul>' +
    '<li><a href="' + ROOT + 'o-kompanii/">О компании</a></li>' +
    '<li><a href="' + ROOT + 'uchebnyj-centr/">Учебный центр</a></li>' +
    '<li><a href="' + ROOT + 'trebovaniya/">Требования государства</a></li>' +
    '<li><a href="' + ROOT + 'politika-konfidencialnosti/">Политика обработки ПДн</a></li>' +
    '<li><a href="' + ROOT + 'soglasie-na-obrabotku-pd/">Согласие на обработку ПДн</a></li>' +
    '<li><a href="#" data-vk-link>Мы во ВКонтакте ↗</a></li>' +
    '</ul></div></div>' +
    '<div class="footer__bottom">' +
    '<span>ООО «Интелтех» · ИНН 2224163541</span>' +
    '<span>© ' + new Date().getFullYear() + ' · Работаем с 2013 года</span>' +
    '</div></div></footer>';

  var footerHost = document.querySelector('[data-site-footer]');
  if (footerHost) footerHost.innerHTML = footerHTML;

  /* ---------- Модальная форма ---------- */

  var DIRECTION_OPTIONS =
    '<option value="">Пока не определились</option>' +
    SOLUTIONS.map(function (s) { return '<option value="' + s[0] + '">' + s[1] + '</option>'; }).join('') +
    '<option value="uchebnyj-centr">Записаться в учебный центр</option>';

  var modalHTML =
    '<div class="modal" id="lead-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" hidden>' +
    '<div class="modal__dialog">' +
    '<button class="modal__close" type="button" data-close-modal aria-label="Закрыть форму">✕</button>' +
    '<form class="form-grid" id="modal-form" action="' + ROOT + 'api/lead" method="post" novalidate>' +
    '<h2 id="modal-title" class="form-field--full" style="font-size:24px;margin-bottom:4px">Подобрать решение</h2>' +
    '<div class="form-field"><label for="modal-name">Имя</label>' +
    '<input id="modal-name" name="name" type="text" autocomplete="name" placeholder="Ваше имя"></div>' +
    '<div class="form-field"><label for="modal-phone">Телефон *</label>' +
    '<input id="modal-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="+7 (___) ___-__-__" required></div>' +
    '<div class="form-field form-field--full"><label for="modal-direction">Направление</label>' +
    '<select id="modal-direction" name="direction">' + DIRECTION_OPTIONS + '</select></div>' +
    '<div class="form-field form-field--full"><label for="modal-vehicles">Количество и тип ТС</label>' +
    '<input id="modal-vehicles" name="vehicles" type="text" placeholder="Например, 3 тягача с полуприцепами"></div>' +
    '<div class="form-field form-field--full"><label for="modal-comment">Комментарий</label>' +
    '<textarea id="modal-comment" name="comment" placeholder="Опишите задачу"></textarea></div>' +
    '<div class="form-field form-field--full" hidden aria-hidden="true">' +
    '<label for="modal-company">Компания</label>' +
    '<input id="modal-company" name="company" type="text" tabindex="-1" autocomplete="off"></div>' +
    '<label class="checkbox-field"><input type="checkbox" name="consent" required>' +
    '<span>Согласен на <a href="' + ROOT + 'soglasie-na-obrabotku-pd/" target="_blank">обработку персональных данных</a></span></label>' +
    '<p class="form-error" data-form-error hidden>Не удалось отправить заявку. Позвоните нам: ' + PHONE + '.</p>' +
    '<div class="form-field--full"><button class="btn" type="submit" style="width:100%">Подобрать решение</button></div>' +
    '</form>' +
    '<div class="form-success" id="modal-success" hidden>' +
    '<div class="form-success__icon" aria-hidden="true">✓</div>' +
    '<h3>Спасибо, перезвоним в течение рабочего дня</h3>' +
    '<p>Можно также написать нам в мессенджер:</p>' +
    '<div class="form-success__buttons">' +
    '<a class="btn btn--secondary" href="' + MAX_URL + '" target="_blank" rel="noopener">MAX</a>' +
    '<a class="btn btn--secondary" href="#" data-telegram-link>Telegram</a></div>' +
    '<p style="margin-top:18px"><button class="btn btn--ghost btn--sm" type="button" data-close-modal>Закрыть</button></p>' +
    '</div></div></div>';

  var modalHost = document.getElementById('lead-modal-host');
  if (modalHost) modalHost.innerHTML = modalHTML;

  /* ---------- Поведение ---------- */

  var header = document.querySelector('.header');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var dropdownButtons = document.querySelectorAll('[data-dropdown-toggle]');
  function closeDropdowns() {
    dropdownButtons.forEach(function (btn) {
      btn.setAttribute('aria-expanded', 'false');
      var menu = document.getElementById(btn.getAttribute('aria-controls'));
      if (menu) menu.hidden = true;
    });
  }
  dropdownButtons.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var menu = document.getElementById(btn.getAttribute('aria-controls'));
      var isOpen = btn.getAttribute('aria-expanded') === 'true';
      closeDropdowns();
      if (!isOpen && menu) {
        btn.setAttribute('aria-expanded', 'true');
        menu.hidden = false;
      }
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav-item')) closeDropdowns();
  });

  var mobilePanel = document.getElementById('mobile-panel');
  var burger = document.querySelector('[data-open-menu]');
  function toggleMenu(open) {
    if (!mobilePanel || !burger) return;
    mobilePanel.hidden = !open;
    burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (burger) burger.addEventListener('click', function () { toggleMenu(mobilePanel.hidden); });
  document.querySelectorAll('[data-close-menu]').forEach(function (el) {
    el.addEventListener('click', function () { toggleMenu(false); });
  });
  document.querySelectorAll('[data-sub-toggle]').forEach(function (summary) {
    summary.addEventListener('click', function () {
      var sub = document.getElementById(summary.getAttribute('aria-controls'));
      var expanded = summary.getAttribute('aria-expanded') === 'true';
      summary.setAttribute('aria-expanded', String(!expanded));
      if (sub) sub.hidden = expanded;
    });
  });

  var modal = document.getElementById('lead-modal');
  var modalForm = document.getElementById('modal-form');
  var modalSuccess = document.getElementById('modal-success');
  var directionSelect = document.getElementById('modal-direction');
  var commentField = document.getElementById('modal-comment');
  var lastFocused = null;

  function openModal(direction, equipment) {
    if (!modal) return;
    lastFocused = document.activeElement;
    if (direction && directionSelect) {
      var option = Array.prototype.find.call(directionSelect.options, function (opt) {
        return opt.value === direction;
      });
      if (option) directionSelect.value = direction;
    }
    if (equipment && commentField) {
      commentField.value = 'Интересует оборудование: ' + equipment + '. ';
    }
    if (modalForm && modalSuccess) {
      modalForm.hidden = false;
      modalSuccess.hidden = true;
    }
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    var firstInput = modal.querySelector('input, select, button');
    if (firstInput) firstInput.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  function bindOpenFormButtons() {
    document.querySelectorAll('[data-open-form]:not([data-form-bound])').forEach(function (btn) {
      btn.setAttribute('data-form-bound', '1');
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        openModal(btn.getAttribute('data-direction'), btn.getAttribute('data-equipment'));
      });
    });
  }
  bindOpenFormButtons();
  /* Для контента, отрисованного скриптами (каталог) после загрузки страницы */
  window.INTELTEH_REBIND_FORMS = function () { bindOpenFormButtons(); };
  document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
    btn.addEventListener('click', closeModal);
  });
  if (modal) {
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeDropdowns();
      toggleMenu(false);
      closeModal();
    }
  });

  /* ---------- Отправка заявок ---------- */

  function collectUtm() {
    var params = new URLSearchParams(window.location.search);
    var utm = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(function (key) {
      var value = params.get(key);
      if (value) utm[key] = value;
    });
    return utm;
  }

  function sendLead(form) {
    /* На сервере работает обработчик api/lead (PHP): honeypot, проверка скорости
       отправки, отбраковка спама со ссылками, письмо на zakaz@intelteh22.ru через
       SMTP заказчика. Пока обработчика нет, заявка сохраняется в localStorage. */
    var data = new FormData(form);
    var utm = collectUtm();
    Object.keys(utm).forEach(function (key) { data.append(key, utm[key]); });
    data.append('page', window.location.href);
    data.append('form_started', form.getAttribute('data-form-started') || '');
    var lead = {
      page: window.location.href,
      name: data.get('name'),
      phone: data.get('phone'),
      direction: data.get('direction'),
      vehicles: data.get('vehicles'),
      comment: data.get('comment'),
      utm: utm,
      at: new Date().toISOString()
    };
    try {
      var stash = JSON.parse(localStorage.getItem('intelteh-leads') || '[]');
      stash.push(lead);
      localStorage.setItem('intelteh-leads', JSON.stringify(stash));
    } catch (err) { /* localStorage недоступен — не мешаем отправке */ }
    return fetch(form.action, {
      method: 'POST',
      body: data,
      headers: { 'X-Requested-With': 'XMLHttpRequest' }
    }).then(function (res) {
      return { ok: res.ok };
    }).catch(function () {
      return { ok: false };
    }).then(function () {
      if (window.metrikaGoalIntelteh) window.metrikaGoalIntelteh('lead_sent');
    });
  }

  function bindLeadForm(form) {
    if (!form) return;
    form.setAttribute('data-form-started', String(Date.now()));
    var success = document.getElementById(form.getAttribute('data-success-target')) ||
      (form.closest('.modal__dialog') ? modalSuccess : null);
    var errorBox = form.querySelector('[data-form-error]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      /* Honeypot: «роботы» заполняют скрытое поле company */
      if (form.querySelector('[name="company"]') && form.querySelector('[name="company"]').value) return;
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var submitBtn = form.querySelector('[type="submit"]');
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Отправляем…'; }
      sendLead(form).then(function () {
        form.hidden = true;
        if (errorBox) errorBox.hidden = true;
        if (success) {
          success.hidden = false;
          var heading = success.querySelector('h3, h2');
          if (heading) heading.setAttribute('tabindex', '-1'), heading.focus();
        }
      }).catch(function () {}).finally(function () {
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = submitBtn.getAttribute('data-label') || 'Подобрать решение'; }
      });
    });
  }
  bindLeadForm(modalForm);
  document.querySelectorAll('form[data-lead-form]').forEach(bindLeadForm);

  /* ---------- Заглушки внешних ссылок (уточняются у заказчика) ---------- */

  document.querySelectorAll('[data-telegram-link]').forEach(function (a) {
    a.setAttribute('title', 'Ссылка на Telegram появится после подтверждения');
    a.addEventListener('click', function (e) { e.preventDefault(); });
  });
  document.querySelectorAll('[data-vk-link]').forEach(function (a) {
    a.setAttribute('title', 'Ссылка на сообщество VK появится после подтверждения');
    a.addEventListener('click', function (e) { e.preventDefault(); });
  });

  /* ---------- Cookie-баннер ---------- */

  var cookieHTML =
    '<div class="cookie-banner" id="cookie-banner" hidden>' +
    '<p>Мы используем файлы cookie и Яндекс.Метрику для улучшения работы сайта. Продолжая пользоваться сайтом, вы соглашаетесь с <a href="' + ROOT + 'politika-konfidencialnosti/">политикой обработки ПДн</a>.</p>' +
    '<div class="cookie-banner__actions">' +
    '<button class="btn btn--sm" type="button" data-cookie-accept>Принимаю</button>' +
    '<button class="btn btn--ghost btn--sm" type="button" data-cookie-close>Закрыть</button>' +
    '</div></div>';
  document.body.insertAdjacentHTML('beforeend', cookieHTML);
  var cookieBanner = document.getElementById('cookie-banner');
  var cookieKey = 'intelteh-cookie-ok';
  try {
    if (!localStorage.getItem(cookieKey)) cookieBanner.hidden = false;
  } catch (err) { cookieBanner.hidden = false; }
  function cookieClose(value) {
    cookieBanner.hidden = true;
    try { localStorage.setItem(cookieKey, value); } catch (err) {}
  }
  cookieBanner.querySelector('[data-cookie-accept]').addEventListener('click', function () { cookieClose('accepted'); });
  cookieBanner.querySelector('[data-cookie-close]').addEventListener('click', function () { cookieClose('declined'); });

  /* ---------- Яндекс.Метрика ----------
     Счётчик существующего сайта (ID 83706196, tag.js). Доступ на редактирование
     для логина kolomeetsil заказчик подтвердил, выдача ожидается — цели ниже
     будут видны в отчёте после выдачи доступа. */
  (function (d, w, c) {
    (w[c] = w[c] || []).push(function () {
      try {
        w['yaCounter83706196'] = new Ya.Metrika2({
          id: 83706196,
          clickmap: true,
          trackLinks: true,
          accurateTrackBounce: true,
          webvisor: false
        });
      } catch (e) {}
    });
    var n = d.getElementsByTagName('script')[0], s = d.createElement('script');
    s.async = true;
    s.src = 'https://mc.yandex.ru/metrika/tag.js';
    n.parentNode.insertBefore(s, n);
  })(document, window, 'yandex_metrika_callbacks');

  function metrikaGoal(goal) {
    if (window.ym) {
      try { window.ym(83706196, 'reachGoal', goal); } catch (e) {}
    }
  }
  window.metrikaGoalIntelteh = metrikaGoal;
  /* Цели: клик по телефону и кнопкам MAX/Telegram */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.indexOf('tel:') === 0) metrikaGoal('click_phone');
    if (href.indexOf('https://max.ru/') === 0) metrikaGoal('click_max');
    if (href.indexOf('https://t.me/') === 0) metrikaGoal('click_telegram');
  });
  /* Цель «отправка формы» вызывается в sendLead после успешной отправки */

  /* ---------- Активный пункт меню ---------- */

  var path = window.location.pathname;
  document.querySelectorAll('.nav-link').forEach(function (a) {
    var href = a.getAttribute('href');
    if (!href) return;
    var abs = new URL(href, window.location.href).pathname;
    if (abs !== '/' && path.indexOf(abs) === 0) a.setAttribute('aria-current', 'page');
  });
})();
