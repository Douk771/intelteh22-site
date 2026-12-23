/* Интелтех — каталог оборудования. Данные хранятся единым списком (п. 5.4 ТЗ):
   новую позицию добавляют в INTELTEH_CATALOG, без вёрстки новой страницы.
   URL карточки: oborudovanie/tovar/?m=<slug>. На боевом сервере планируется
   ЧПУ-rewrite на /oborudovanie/tovar/<slug>/. */
(function () {
  'use strict';

  var CATEGORIES = [
    {
      slug: 'takhografy-i-karty',
      title: 'Тахографы и карты',
      short: '«Меркурий ТА-001», карты водителя и предприятия, ридеры',
      intro: 'Тахографы из перечня Росавтотранса и карты для работы с ними. Карты водителя РФ и ЕСТР, карты предприятия, ридеры и программное обеспечение для выгрузки и анализа данных.',
      transport: ['gruzovye', 'passazhirskie', 'opasnye']
    },
    {
      slug: 'terminaly-i-datchiki',
      title: 'Терминалы мониторинга и датчики',
      short: 'Navtelecom Signal и Smart, Omnicomm, ЭСКОРТ TD-BLE, ДУТ',
      intro: 'GPS/ГЛОНАСС-терминалы и датчики для мониторинга транспорта: уровень топлива, угол наклона, местоположение и маршрут. Работают с платформами Wialon, АСМ ЭРА, Axenta и Janti.',
      transport: ['gruzovye', 'passazhirskie', 'opasnye', 'agro']
    },
    {
      slug: 'nagruzka-na-os-i-davlenie-v-shinakh',
      title: 'Нагрузка на ось и давление в шинах',
      short: 'Беспроводная eCargosens и системы EVA PRO',
      intro: 'Бортовые системы взвешивания и контроля давления и температуры в шинах. Помогают избежать штрафов с камер АПВГК по ст. 12.21.1 КоАП РФ.',
      transport: ['gruzovye', 'opasnye']
    },
    {
      slug: 'oborudovanie-dlya-dopog',
      title: 'Оборудование для ДОПОГ',
      short: 'УОС НК-80, ГВ АКБ «Надёжный контроль», маяки NCONT',
      intro: 'Оборудование для перевозки опасных грузов по ДОПОГ гл. 9 и ПП РФ № 969: устройства ограничения скорости, главные выключатели АКБ, маяки и другое оборудование NCONT.',
      transport: ['gruzovye', 'opasnye']
    },
    {
      slug: 'videonablyudenie',
      title: 'Видеонаблюдение',
      short: 'Готовые комплекты CARVIS по ПП 969 для автобусов и опасных грузов',
      intro: 'Автомобильные видеорегистраторы, камеры и готовые комплекты для пассажирского транспорта и перевозки опасных грузов (ПП РФ № 969).',
      transport: ['gruzovye', 'passazhirskie', 'opasnye']
    },
    {
      slug: 'agronavigatsiya-i-avtopilotirovanie',
      title: 'Агронавигация и автопилотирование',
      short: 'Агронавигаторы AGN, Trimble GFX-750, автопилоты EFT GROUP',
      intro: 'Сельхознавигация и системы автопилотирования EFT GROUP: подбор конкретной модели под технику, установка и настройка. «Интелтех» — дилер EFT GROUP.',
      transport: ['agro']
    },
    {
      slug: 'identifikatsiya-bvs',
      title: 'Идентификация БВС',
      short: 'Оборудование удалённой идентификации дронов по ПП 1701',
      intro: 'Устройства удалённой идентификации беспилотных воздушных судов по ПП РФ № 1701. Дроны не продаём — оснащаем существующие БВС.',
      transport: ['bvs']
    },
    {
      slug: 'svyaz-i-avtoinformatory',
      title: 'Связь и автоинформаторы',
      short: 'Автомобильные рации и автоинформаторы для автобусов',
      intro: 'Автомобильные рации и автоинформаторы для пассажирских перевозок.',
      transport: ['gruzovye', 'passazhirskie']
    }
  ];

  var PRODUCTS = [
    {
      slug: 'merkurij-ta-001',
      name: 'Тахограф «Меркурий ТА-001»',
      brand: 'Инкотекс',
      category: 'takhografy-i-karty',
      text: 'Цифровой тахограф из перечня Росавтотранса для контроля режима труда и отдыха водителей.',
      transport: ['gruzovye', 'passazhirskie', 'opasnye'],
      solutions: ['takhografiya', 'passazhirskie-perevozki', 'dopog'],
      compliance: ['В перечне ФБУ «Росавтотранс»', 'Работа с картами РФ и ЕСТР'],
      specs: [
        ['Контроль', 'Скорости, режима труда и отдыха, маршрута'],
        ['Карты', 'Водителя РФ и ЕСТР, предприятия'],
        ['Слоты', '2 слота для карт'],
        ['Установка', 'Монтаж, калибровка и поверка в мастерских РФ 0453 и RUS 873']
      ],
      work: ['Поставка', 'Монтаж', 'Калибровка и поверка', 'Документы', 'Обучение водителя'],
      img: ''
    },
    {
      slug: 'karta-voditelya-rf',
      name: 'Карта водителя РФ',
      brand: 'СКЗИ',
      category: 'takhografy-i-karty',
      text: 'Карта для работы с цифровыми тахографами внутри России. Оформляем и помогаем с заявлением.',
      transport: ['gruzovye', 'passazhirskie', 'opasnye'],
      solutions: ['takhografiya'],
      compliance: ['Оформление в день обращения по готовности'],
      specs: [['Назначение', 'Идентификация водителя в тахографе'], ['Срок', '3 года'], ['Для кого', 'Водители грузового и пассажирского транспорта']],
      work: ['Консультация', 'Оформление заявления', 'Выдача карты'],
      img: ''
    },
    {
      slug: 'karta-voditelya-estr',
      name: 'Карта водителя ЕСТР',
      brand: 'СКЗИ',
      category: 'takhografy-i-karty',
      text: 'Карта водителя для международных перевозок — действует во всех странах, подписавших соглашение ЕСТР.',
      transport: ['gruzovye', 'passazhirskie'],
      solutions: ['takhografiya'],
      compliance: ['Международное соглашение ЕСТР'],
      specs: [['Назначение', 'Работа с тахографами при международных перевозках'], ['Срок', '3 года'], ['Для кого', 'Водители, выезжающие за пределы РФ']],
      work: ['Консультация', 'Оформление заявления', 'Выдача карты'],
      img: ''
    },
    {
      slug: 'karta-predpriyatiya',
      name: 'Карта предприятия',
      brand: 'СКЗИ',
      category: 'takhografy-i-karty',
      text: 'Карта для выгрузки данных из тахографов автопарка и блокировки/разблокировки приборов.',
      transport: ['gruzovye', 'passazhirskie', 'opasnye'],
      solutions: ['takhografiya'],
      compliance: [],
      specs: [['Назначение', 'Выгрузка и защита данных тахографа'], ['Срок', 'до 5 лет']],
      work: ['Консультация', 'Оформление', 'Выдача карты'],
      img: ''
    },
    {
      slug: 'gr-cards',
      name: 'GR.CARDS — считывание и анализ карт',
      brand: 'GEOROUTE',
      category: 'takhografy-i-karty',
      text: 'Ридеры и программное обеспечение для выгрузки данных с карт водителей и тахографов с анализом нарушений.',
      transport: ['gruzovye', 'passazhirskie'],
      solutions: ['takhografiya', 'monitoring'],
      compliance: [],
      specs: [['Функции', 'Выгрузка данных, контроль нарушений, отчёты'], ['Производитель', 'georoute.ru']],
      work: ['Поставка ридера', 'Установка ПО', 'Обучение'],
      img: ''
    },
    {
      slug: 'navtelecom-signal',
      name: 'Navtelecom Signal S-2651',
      brand: 'НАВТЕЛЕКОМ',
      category: 'terminaly-i-datchiki',
      text: 'ГЛОНАСС/GPS-терминал мониторинга транспорта с поддержкой датчиков топлива и CAN-шины.',
      transport: ['gruzovye', 'passazhirskie', 'opasnye', 'agro'],
      solutions: ['monitoring', 'dopog', 'passazhirskie-perevozki'],
      compliance: ['Поддержка АСН (ПП 2216) в составе комплекта'],
      specs: [['Навигация', 'ГЛОНАСС + GPS'], ['Датчики', 'ДУТ, CAN-шина, дискретные входы'], ['Платформы', 'Wialon, АСМ ЭРА, Axenta, Janti']],
      work: ['Поставка', 'Монтаж', 'Настройка платформы', 'Обучение'],
      img: ''
    },
    {
      slug: 'navtelecom-smart',
      name: 'Navtelecom Smart S-2433',
      brand: 'НАВТЕЛЕКОМ',
      category: 'terminaly-i-datchiki',
      text: 'Компактный терминал мониторинга для легкового и лёгкого коммерческого транспорта.',
      transport: ['gruzovye', 'passazhirskie'],
      solutions: ['monitoring'],
      compliance: [],
      specs: [['Навигация', 'ГЛОНАСС + GPS'], ['Питание', 'Встроенная АКБ'], ['Платформы', 'Wialon, Axenta']],
      work: ['Поставка', 'Монтаж', 'Настройка платформы'],
      img: ''
    },
    {
      slug: 'omnicomm',
      name: 'Omnicomm',
      brand: 'Omnicomm',
      category: 'terminaly-i-datchiki',
      text: 'Терминалы и датчики уровня топлива для точного учёта расхода топлива на транспорте.',
      transport: ['gruzovye', 'passazhirskie', 'agro'],
      solutions: ['monitoring'],
      compliance: [],
      specs: [['Контроль', 'Уровень и расход топлива'], ['Датчики', 'ДУТ высокой точности'], ['Платформы', 'Wialon, АСМ ЭРА, Axenta']],
      work: ['Поставка', 'Монтаж', 'Калибровка ДУТ', 'Настройка отчётов'],
      img: ''
    },
    {
      slug: 'eskort-td-ble',
      name: '«ЭСКОРТ TD-BLE»',
      brand: 'ГК «Эскорт»',
      category: 'terminaly-i-datchiki',
      text: 'Терминал мониторинга с беспроводным подключением датчиков по Bluetooth для быстрого монтажа.',
      transport: ['gruzovye', 'passazhirskie', 'agro'],
      solutions: ['monitoring'],
      compliance: [],
      specs: [['Подключение датчиков', 'Bluetooth (без прокладки кабелей)'], ['Навигация', 'ГЛОНАСС + GPS'], ['Платформы', 'Wialon, Axenta']],
      work: ['Поставка', 'Монтаж', 'Настройка платформы'],
      img: ''
    },
    {
      slug: 'dut-eskort',
      name: 'Датчики уровня и угла наклона «Эскорт»',
      brand: 'ГК «Эскорт»',
      category: 'terminaly-i-datchiki',
      text: 'Датчики уровня топлива и угла наклона кузова для контроля слива, перелива и выгрузки.',
      transport: ['gruzovye', 'agro'],
      solutions: ['monitoring'],
      compliance: [],
      specs: [['ДУТ', 'Точность до 1%'], ['Угол наклона', 'Контроль подъёма кузова'], ['Подключение', 'RS-485 / Bluetooth']],
      work: ['Поставка', 'Монтаж', 'Калибровка'],
      img: ''
    },
    {
      slug: 'ecargosens',
      name: 'eCargosens — беспроводная нагрузка на ось',
      brand: 'ГК «Эскорт»',
      category: 'nagruzka-na-os-i-davlenie-v-shinakh',
      text: 'Беспроводная система контроля нагрузки на ось для грузовиков и прицепов с пневмоподвеской.',
      transport: ['gruzovye'],
      solutions: ['nagruzka-na-os', 'monitoring'],
      compliance: ['Помогает избежать штрафов по ст. 12.21.1 КоАП РФ'],
      specs: [
        ['Для кого', 'Грузовики и прицепы с пневмоподвеской'],
        ['Датчики', 'Беспроводные Bluetooth 5.0 LR, защита IP68'],
        ['Питание', 'До 3 лет от одного комплекта батарей'],
        ['Точность', 'Погрешность до 1%'],
        ['Интеграция', 'RS-485 (LLS) в платформы мониторинга']
      ],
      work: ['Осмотр и подбор', 'Монтаж без вмешательства в заводские системы', 'Калибровка на реальном весе', 'Обучение водителя'],
      img: 'assets/img/ecargosens.jpg'
    },
    {
      slug: 'eva-pro',
      name: 'EVA PRO — TPMS + Axle Load',
      brand: 'EVA PRO',
      category: 'nagruzka-na-os-i-davlenie-v-shinakh',
      text: 'Контроль давления и температуры в шинах с опцией контроля нагрузки на ось и удалённым мониторингом.',
      transport: ['gruzovye', 'opasnye'],
      solutions: ['nagruzka-na-os', 'monitoring', 'dopog'],
      compliance: ['Продлевает жизнь шин, снижает риск ДТП'],
      specs: [
        ['Для кого', 'Грузовые автомобили, тягачи с прицепами, спецтехника'],
        ['Датчики', 'Внутренние и внешние, контроль каждого колеса'],
        ['Сигналы', 'Звуковое предупреждение при падении давления и перегреве'],
        ['Мониторинг', 'Личный кабинет, уведомления в мессенджер'],
        ['Опция', 'Датчики нагрузки на ось']
      ],
      work: ['Подбор комплекта', 'Монтаж', 'Настройка порогов', 'Подключение мониторинга'],
      img: 'assets/img/eva-pro.jpg'
    },
    {
      slug: 'uos-nk-80',
      name: 'Устройство ограничения скорости НК-80',
      brand: 'NCONT',
      category: 'oborudovanie-dlya-dopog',
      text: 'УОС для перевозки опасных грузов — ограничивает скорость до 90 км/ч по требованиям ДОПОГ гл. 9.',
      transport: ['opasnye'],
      solutions: ['dopog'],
      compliance: ['ДОПОГ гл. 9', 'ПП РФ № 969'],
      specs: [['Назначение', 'Ограничение скорости 90 км/ч'], ['Для кого', 'Транспортные средства категории ОПОП, АТ, FL, AT']],
      work: ['Поставка', 'Монтаж', 'Проверка и документы'],
      img: ''
    },
    {
      slug: 'gv-akb-nadezhnyj-kontrol',
      name: 'Главный выключатель АКБ «Надёжный контроль»',
      brand: 'NCONT',
      category: 'oborudovanie-dlya-dopog',
      text: 'Электрический главный выключатель аккумуляторной батареи для перевозок опасных грузов.',
      transport: ['opasnye'],
      solutions: ['dopog'],
      compliance: ['ДОПОГ гл. 9', 'ПП РФ № 969'],
      specs: [['Назначение', 'Аварийное и штатное отключение АКБ'], ['Управление', 'Из кабины и внешняя кнопка']],
      work: ['Поставка', 'Монтаж', 'Проверка и документы'],
      img: ''
    },
    {
      slug: 'mayaki-ncont',
      name: 'Маяки и оборудование NCONT',
      brand: 'NCONT',
      category: 'oborudovanie-dlya-dopog',
      text: 'Сопутствующее оборудование для оснащения транспорта под перевозку опасных грузов.',
      transport: ['opasnye'],
      solutions: ['dopog'],
      compliance: ['ДОПОГ гл. 9'],
      specs: [['Состав', 'Подбирается под тип перевозки и ТС']],
      work: ['Консультация', 'Подбор', 'Монтаж', 'Документы'],
      img: ''
    },
    {
      slug: 'carvis-komplekt',
      name: 'Готовые комплекты видеонаблюдения CARVIS',
      brand: 'CARVIS',
      category: 'videonablyudenie',
      text: 'Комплекты видеорегистраторов и камер для автобусов и перевозки опасных грузов по ПП РФ № 969.',
      transport: ['passazhirskie', 'opasnye'],
      solutions: ['passazhirskie-perevozki', 'dopog'],
      compliance: ['ПП РФ № 969'],
      specs: [['Состав', 'Регистратор, камеры, накопитель'], ['Для кого', 'Автобусы и ТС категории ОПОП']],
      work: ['Подбор комплекта', 'Монтаж', 'Настройка', 'Документы'],
      img: ''
    },
    {
      slug: 'agn-at5',
      name: 'Агронавигатор AGN АТ5',
      brand: 'AGN',
      category: 'agronavigatsiya-i-avtopilotirovanie',
      text: 'Сельхознавигация для точного вождения по параллельным линиям и контроля обработанных площадей.',
      transport: ['agro'],
      solutions: ['agro-i-bespilotniki'],
      compliance: [],
      specs: [['Задачи', 'Параллельное вождение, подсчёт площади'], ['Точность', 'RTK-готов']],
      work: ['Подбор', 'Монтаж на технику', 'Настройка полей', 'Обучение механизатора'],
      img: ''
    },
    {
      slug: 'trimble-gfx-750',
      name: 'Trimble GFX-750',
      brand: 'Trimble',
      category: 'agronavigatsiya-i-avtopilotirovanie',
      text: 'Дисплей навигации с точным позиционированием для агротехники.',
      transport: ['agro'],
      solutions: ['agro-i-bespilotniki'],
      compliance: [],
      specs: [['Экран', '10"', 'сельхознавигация и управление implementами'], ['Точность', 'от субметровой до RTK']],
      work: ['Подбор', 'Монтаж', 'Настройка', 'Обучение'],
      img: ''
    },
    {
      slug: 'eft-group-avtopilot',
      name: 'Системы автопилотирования EFT GROUP',
      brand: 'EFT GROUP',
      category: 'agronavigatsiya-i-avtopilotirovanie',
      text: 'Автопилоты для тракторов и комбайнов, включая подруливающие устройства. Мы — дилер EFT GROUP: подбор модели, установка и настройка.',
      transport: ['agro'],
      solutions: ['agro-i-bespilotniki'],
      compliance: [],
      specs: [['Состав', 'Контроллер, датчики, привод руля / подруливающее устройство'], ['Подбор', 'Под конкретную модель техники']],
      work: ['Осмотр техники', 'Подбор модели', 'Установка', 'Настройка и обучение'],
      img: ''
    },
    {
      slug: 'identifikatsiya-bvs',
      name: 'Устройства удалённой идентификации БВС',
      brand: 'АО «ГЛОНАСС»',
      category: 'identifikatsiya-bvs',
      text: 'Оборудование для передачи данных о полёте беспилотника в систему «ЭРА-ГЛОНАСС» через сервис «Небо» (ПП РФ № 1701).',
      transport: ['bvs'],
      solutions: ['agro-i-bespilotniki'],
      compliance: ['ПП РФ № 1701 — обязательно с 01.03.2026'],
      specs: [['Назначение', 'Удалённая идентификация БВС'], ['Сервис', 'nebo.aoglonass.ru'], ['Важно', 'Дроны не продаём — оснащаем существующие БВС']],
      work: ['Консультация', 'Подбор устройства', 'Установка и настройка', 'Регистрация'],
      img: ''
    },
    {
      slug: 'avtoinformatory',
      name: 'Автоинформаторы',
      brand: '—',
      category: 'svyaz-i-avtoinformatory',
      text: 'Голосовое информирование пассажиров для автобусов и маршрутных такси.',
      transport: ['passazhirskie'],
      solutions: ['passazhirskie-perevozki'],
      compliance: [],
      specs: [['Назначение', 'Автоматические объявления остановок'], ['Управление', 'GPS-триггеры, запись маршрута']],
      work: ['Поставка', 'Монтаж', 'Запись маршрута', 'Обучение'],
      img: ''
    },
    {
      slug: 'ratsii',
      name: 'Автомобильные рации',
      brand: '—',
      category: 'svyaz-i-avtoinformatory',
      text: 'Радиостанции для связи водителей с диспетчером и внутри колонны.',
      transport: ['gruzovye', 'passazhirskie'],
      solutions: ['passazhirskie-perevozki', 'monitoring'],
      compliance: [],
      specs: [['Назначение', 'Связь в рейсе, работа колонной'], ['Монтаж', 'Антенна и питание от бортовой сети']],
      work: ['Поставка', 'Монтаж', 'Настройка частот'],
      img: ''
    }
  ];

  var TRANSPORT = {
    gruzovye: 'Грузовой',
    passazhirskie: 'Пассажирский',
    opasnye: 'Опасные грузы',
    agro: 'Агро',
    bvs: 'БВС'
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var scriptEl = document.currentScript;
  var ROOT = scriptEl ? scriptEl.src.replace(/assets\/js\/catalog\.js.*$/, '') : '/';

  function productCard(p) {
    return '<a class="card product-card" href="' + ROOT + 'oborudovanie/tovar/?m=' + p.slug + '">' +
      '<div class="equip-photo">' + photoHtml(p, p.name) + '</div>' +
      '<span class="product-card__brand">' + esc(p.brand) + '</span>' +
      '<h3>' + esc(p.name) + '</h3>' +
      '<p class="product-card__text">' + esc(p.text) + '</p>' +
      '<span class="product-card__more">Подробнее →</span></a>';
  }

  function photoHtml(p, alt) {
    if (p.img) {
      var webp = p.img.replace(/\.jpg$/, '.webp');
      return '<picture>' +
        '<source srcset="' + ROOT + webp + '" type="image/webp">' +
        '<img src="' + ROOT + p.img + '" alt="' + esc(alt) + '" loading="lazy" width="960" height="540"></picture>';
    }
    return '<div style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;min-height:120px;color:#4F5B66;font-size:13px;text-align:center;padding:12px">' +
      '<span>Фото оборудования<br><span class="placeholder-note">предоставляет заказчик</span></span></div>';
  }

  function productMatches(p, query, transport) {
    if (transport && p.transport.indexOf(transport) === -1) return false;
    if (!query) return true;
    var hay = (p.name + ' ' + p.brand + ' ' + p.text).toLowerCase();
    return hay.indexOf(query.toLowerCase()) !== -1;
  }

  /* Каталог: плитки категорий + поиск + фильтр по типу транспорта */
  var catalogHost = document.querySelector('[data-catalog-index]');
  if (catalogHost) {
    var searchInput = catalogHost.querySelector('[data-catalog-search]');
    var chipsHost = catalogHost.querySelector('[data-catalog-chips]');
    var gridHost = catalogHost.querySelector('[data-catalog-grid]');
    var state = { q: '', transport: '' };

    chipsHost.innerHTML = '<button class="chip" type="button" data-transport="" aria-pressed="true">Все</button>' +
      Object.keys(TRANSPORT).map(function (key) {
        return '<button class="chip" type="button" data-transport="' + key + '" aria-pressed="false">' + TRANSPORT[key] + '</button>';
      }).join('');

    function render() {
      var visible = PRODUCTS.filter(function (p) { return productMatches(p, state.q, state.transport); });
      if (!visible.length) {
        gridHost.innerHTML = '<div class="catalog-empty"><p><strong>Ничего не нашлось.</strong></p>' +
          '<p>Попробуйте изменить запрос или фильтр — или оставьте заявку, подберём сами.</p>' +
          '<p><button class="btn btn--sm" type="button" data-open-form>Подобрать решение</button></p></div>';
        if (window.INTELTEH_REBIND_FORMS) window.INTELTEH_REBIND_FORMS();
        return;
      }
      var counts = {};
      visible.forEach(function (p) { counts[p.category] = (counts[p.category] || 0) + 1; });
      gridHost.innerHTML = CATEGORIES.filter(function (c) { return !state.q && !state.transport; }).length && !state.q && !state.transport
        ? CATEGORIES.map(function (c) { return categoryTile(c); }).join('')
        : visible.map(productCard).join('');
    }

    function categoryTile(c) {
      return '<a class="card product-card" href="' + ROOT + 'oborudovanie/' + c.slug + '/">' +
        '<h3>' + esc(c.title) + '</h3>' +
        '<p class="product-card__text">' + esc(c.short) + '</p>' +
        '<span class="product-card__more">Открыть категорию →</span></a>';
    }

    searchInput.addEventListener('input', function () { state.q = searchInput.value.trim(); render(); });
    chipsHost.addEventListener('click', function (e) {
      var chip = e.target.closest('.chip');
      if (!chip) return;
      state.transport = chip.getAttribute('data-transport');
      chipsHost.querySelectorAll('.chip').forEach(function (c) {
        c.setAttribute('aria-pressed', String(c === chip));
      });
      render();
    });
    render();
  }

  /* Страница категории */
  var categoryHost = document.querySelector('[data-category-page]');
  if (categoryHost) {
    var slug = categoryHost.getAttribute('data-category-page');
    var category = CATEGORIES.filter(function (c) { return c.slug === slug; })[0];
    var items = PRODUCTS.filter(function (p) { return p.category === slug; });
    var titleEl = document.getElementById('category-title') || document.getElementById('page-title');
    var introEl = document.getElementById('category-intro');
    var crumbEl = document.getElementById('category-crumb');
    if (category) {
      if (titleEl) titleEl.textContent = category.title;
      if (crumbEl) crumbEl.textContent = category.title;
      if (introEl) introEl.textContent = category.intro;
      document.title = category.title + ' — каталог оборудования | ООО «Интелтех»';
    }
    categoryHost.innerHTML = items.length
      ? '<div class="product-grid">' + items.map(productCard).join('') + '</div>'
      : '<div class="catalog-empty"><p>Позиции категории уточняются — перечень оборудования предоставляет заказчик.</p>' +
        '<p><button class="btn btn--sm" type="button" data-open-form>Подобрать решение</button></p></div>';
    if (window.INTELTEH_REBIND_FORMS) window.INTELTEH_REBIND_FORMS();
  }

  /* Карточка товара */
  var productHost = document.querySelector('[data-product-page]');
  if (productHost) {
    var m = new URLSearchParams(window.location.search).get('m');
    var p = PRODUCTS.filter(function (x) { return x.slug === m; })[0];
    if (!p) {
      productHost.innerHTML = '<div class="catalog-empty"><p><strong>Оборудование не найдено.</strong></p>' +
        '<p><a class="btn btn--sm" href="' + ROOT + 'oborudovanie/">Перейти в каталог</a></p></div>';
      return;
    }
    var cat = CATEGORIES.filter(function (c) { return c.slug === p.category; })[0];
    var crumbs = document.getElementById('product-crumbs');
    if (crumbs && cat) {
      crumbs.innerHTML = '<ol><li><a href="' + ROOT + '">Главная</a></li>' +
        '<li><a href="' + ROOT + 'oborudovanie/">Оборудование</a></li>' +
        '<li><a href="' + ROOT + 'oborudovanie/' + cat.slug + '/">' + esc(cat.title) + '</a></li>' +
        '<li><span aria-current="page">' + esc(p.name) + '</span></li></ol>';
    }
    document.title = p.name + ' — купить, установить | ООО «Интелтех»';
    var canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    canonical.setAttribute('href', 'https://intelteh22.ru/oborudovanie/tovar/?m=' + p.slug);
    document.head.appendChild(canonical);
    var ogUrl = document.createElement('meta');
    ogUrl.setAttribute('property', 'og:url');
    ogUrl.setAttribute('content', canonical.getAttribute('href'));
    document.head.appendChild(ogUrl);
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', p.text);

    var solutionsLinks = (p.solutions || []).map(function (s) {
      var found = null;
      /* Имена решений заданы в site.js; здесь дублируем минимум для ссылок */
      var NAMES = {
        'nagruzka-na-os': 'Нагрузка на ось', 'dopog': 'ДОПОГ под ключ', 'monitoring': 'Мониторинг и контроль топлива',
        'takhografiya': 'Тахография и карты', 'passazhirskie-perevozki': 'Пассажирские перевозки',
        'agro-i-bespilotniki': 'Агро и беспилотники', 'izmeneniya-konstrukcii': 'Изменения в конструкции ТС',
        'nestandartnye-zadachi': 'Нестандартные задачи'
      };
      found = NAMES[s] || s;
      return '<a href="' + ROOT + 'resheniya/' + s + '/">' + esc(found) + '</a>';
    }).join(' · ');

    productHost.innerHTML =
      '<div class="product-hero">' +
      '<div class="product-hero__photo">' + photoHtml(p, p.name) + '</div>' +
      '<div>' +
      '<p class="card__kicker">' + esc(p.brand) + '</p>' +
      '<h1 style="font-size:clamp(24px,3vw,34px)">' + esc(p.name) + '</h1>' +
      '<p class="lead">' + esc(p.text) + '</p>' +
      (p.compliance && p.compliance.length ? '<div class="tag-row">' + p.compliance.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') + '</div>' : '') +
      '<h2 style="font-size:20px;margin-top:18px">Характеристики</h2>' +
      '<table class="spec-table"><tbody>' + p.specs.map(function (row) {
        return '<tr><th>' + esc(row[0]) + '</th><td>' + esc(row.slice(1).join(' — ')) + '</td></tr>';
      }).join('') + '</tbody></table>' +
      '<h2 style="font-size:20px;margin-top:18px">Что входит в работу</h2>' +
      '<ul class="check-list">' + p.work.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') + '</ul>' +
      (solutionsLinks ? '<p style="margin-top:16px"><strong>Используется в решениях:</strong> ' + solutionsLinks + '</p>' : '') +
      '<div class="form-success__buttons" style="justify-content:flex-start;margin-top:20px">' +
      '<button class="btn" type="button" data-open-form data-direction="' + (p.solutions[0] || '') + '" data-equipment="' + esc(p.name) + '">Подобрать и установить</button>' +
      '<a class="btn btn--secondary" href="tel:+73852549449">Позвонить</a>' +
      '</div></div></div>';
    if (window.INTELTEH_REBIND_FORMS) window.INTELTEH_REBIND_FORMS();
  }
})();
