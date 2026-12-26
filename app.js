(function () {
  'use strict';

  var STORAGE_KEY = 'bieLouLuggage.v2';

  /* ==================== 出行模板 ====================
     以后增加新的出行类型，往这里加一项即可：
     主界面的新建面板会自动列出它。 */
  var TEMPLATES = {
    short: {
      id: 'short',
      name: '短途旅行',
      scene: 'general',
      photo: 'countryside',
      tagline: '1-3 天，一个背包就走',
      categories: [
        {
          id: 'last', name: '最后拿', emoji: '🚪', last: true,
          items: [
            { name: '手机', emoji: '📱', essential: true },
            { name: '钥匙', emoji: '🔑', essential: true },
            { name: '钱包 / 证件', emoji: '🪪', essential: true },
            { name: '充电宝', emoji: '🔋' }
          ]
        },
        {
          id: 'docs', name: '证件 · 钱财', emoji: '💳',
          items: [
            { name: '身份证', emoji: '🪪', essential: true },
            { name: '银行卡', emoji: '💳' },
            { name: '现金', emoji: '💵' },
            { name: '车票 / 门票', emoji: '🎫' },
            { name: '酒店预订', emoji: '🏨' }
          ]
        },
        {
          id: 'tech', name: '电子 · 充电', emoji: '🔌',
          items: [
            { name: '手机', emoji: '📱', essential: true },
            { name: '充电器', emoji: '🔌', essential: true },
            { name: '充电宝', emoji: '🔋' },
            { name: '耳机', emoji: '🎧' },
            { name: '数据线', emoji: '🧵' }
          ]
        },
        {
          id: 'clothes', name: '衣物 · 鞋帽', emoji: '👕',
          items: [
            { name: '换洗上衣', emoji: '👕' },
            { name: '裤子 / 裙子', emoji: '👖' },
            { name: '内衣', emoji: '🩲' },
            { name: '袜子', emoji: '🧦' },
            { name: '外套', emoji: '🧥' },
            { name: '睡衣', emoji: '🛌' },
            { name: '舒服的鞋', emoji: '👟' }
          ]
        },
        {
          id: 'toiletries', name: '洗漱 · 护肤', emoji: '🧴',
          items: [
            { name: '牙刷', emoji: '🪥' },
            { name: '牙膏', emoji: '🧴' },
            { name: '洗面奶', emoji: '🧼' },
            { name: '面霜', emoji: '🫧' },
            { name: '防晒霜', emoji: '☀️' },
            { name: '梳子', emoji: '🪮' }
          ]
        },
        {
          id: 'health', name: '药品 · 健康', emoji: '💊',
          items: [
            { name: '常用药', emoji: '💊', essential: true },
            { name: '创可贴', emoji: '🩹' },
            { name: '口罩', emoji: '😷' }
          ]
        },
        {
          id: 'misc', name: '其它 · 随身', emoji: '🎒',
          items: [
            { name: '雨伞', emoji: '☂️' },
            { name: '水杯', emoji: '🥤' },
            { name: '纸巾 / 湿巾', emoji: '🧻' },
            { name: '零食', emoji: '🍫' },
            { name: '购物袋', emoji: '👜' }
          ]
        }
      ]
    },

    long: {
      id: 'long',
      name: '长途旅行',
      scene: 'beach',
      photo: 'beach',
      tagline: '4 天以上，行李要耐住',
      categories: [
        {
          id: 'last', name: '最后拿', emoji: '🚪', last: true,
          items: [
            { name: '手机', emoji: '📱', essential: true },
            { name: '钥匙', emoji: '🔑', essential: true },
            { name: '钱包 / 证件', emoji: '🪪', essential: true },
            { name: '充电宝', emoji: '🔋', essential: true },
            { name: '耳机', emoji: '🎧' }
          ]
        },
        {
          id: 'docs', name: '证件 · 钱财', emoji: '💳',
          items: [
            { name: '身份证 / 护照', emoji: '🪪', essential: true },
            { name: '银行卡', emoji: '💳', essential: true },
            { name: '现金', emoji: '💵' },
            { name: '机票 / 车票', emoji: '🎫' },
            { name: '酒店预订', emoji: '🏨' },
            { name: '保险单', emoji: '📄' },
            { name: '驾照', emoji: '🚗' }
          ]
        },
        {
          id: 'tech', name: '电子 · 充电', emoji: '🔌',
          items: [
            { name: '手机', emoji: '📱', essential: true },
            { name: '充电器', emoji: '🔌', essential: true },
            { name: '充电宝', emoji: '🔋', essential: true },
            { name: '数据线', emoji: '🧵' },
            { name: '耳机', emoji: '🎧' },
            { name: '转换插头', emoji: '🌐' },
            { name: '相机', emoji: '📷' }
          ]
        },
        {
          id: 'clothes', name: '衣物 · 鞋帽', emoji: '👕',
          items: [
            { name: '换洗上衣', emoji: '👕' },
            { name: '裤子 / 裙子', emoji: '👖' },
            { name: '内衣', emoji: '🩲' },
            { name: '袜子', emoji: '🧦' },
            { name: '外套', emoji: '🧥' },
            { name: '睡衣', emoji: '🛌' },
            { name: '走路的鞋', emoji: '👟' },
            { name: '拖鞋', emoji: '🩴' },
            { name: '泳衣', emoji: '🩱' },
            { name: '太阳镜', emoji: '🕶️' },
            { name: '遮阳帽', emoji: '👒' }
          ]
        },
        {
          id: 'toiletries', name: '洗漱 · 护肤', emoji: '🧴',
          items: [
            { name: '牙刷', emoji: '🪥' },
            { name: '牙膏', emoji: '🧴' },
            { name: '洗面奶', emoji: '🧼' },
            { name: '面霜', emoji: '🫧' },
            { name: '防晒霜', emoji: '☀️' },
            { name: '洗发水', emoji: '🧴' },
            { name: '梳子', emoji: '🪮' },
            { name: '剃须刀', emoji: '🪒' }
          ]
        },
        {
          id: 'health', name: '药品 · 健康', emoji: '💊',
          items: [
            { name: '常用药', emoji: '💊', essential: true },
            { name: '创可贴', emoji: '🩹' },
            { name: '晕车药', emoji: '😵' },
            { name: '口罩', emoji: '😷' },
            { name: '驱蚊液', emoji: '🦟' }
          ]
        },
        {
          id: 'misc', name: '其它 · 随身', emoji: '🎒',
          items: [
            { name: '雨伞', emoji: '☂️' },
            { name: '水杯', emoji: '🥤' },
            { name: '纸巾 / 湿巾', emoji: '🧻' },
            { name: '零食', emoji: '🍫' },
            { name: '洗衣袋', emoji: '🧺' },
            { name: '折叠包', emoji: '👜' }
          ]
        }
      ]
    },

    business: {
      id: 'business',
      name: '出差',
      scene: 'business',
      photo: 'city',
      tagline: '电脑、正装、名片',
      categories: [
        {
          id: 'last', name: '最后拿', emoji: '🚪', last: true,
          items: [
            { name: '手机', emoji: '📱', essential: true },
            { name: '钥匙', emoji: '🔑', essential: true },
            { name: '门禁卡', emoji: '🎫', essential: true },
            { name: '充电宝', emoji: '🔋' }
          ]
        },
        {
          id: 'docs', name: '证件 · 名片', emoji: '💳',
          items: [
            { name: '身份证', emoji: '🪪', essential: true },
            { name: '银行卡', emoji: '💳', essential: true },
            { name: '名片', emoji: '📇' },
            { name: '会议邀请函', emoji: '📄' },
            { name: '工牌', emoji: '🎫' }
          ]
        },
        {
          id: 'work', name: '工作设备', emoji: '💻',
          items: [
            { name: '笔记本', emoji: '💻', essential: true },
            { name: '电源适配器', emoji: '🔌', essential: true },
            { name: '鼠标', emoji: '🖱️' },
            { name: 'U 盘', emoji: '💾' },
            { name: '转接头', emoji: '🔗' }
          ]
        },
        {
          id: 'formal', name: '正装 · 内衣', emoji: '👔',
          items: [
            { name: '衬衫', emoji: '👔', essential: true },
            { name: '西裤', emoji: '👖' },
            { name: '西装外套', emoji: '🧥' },
            { name: '皮鞋', emoji: '👞' },
            { name: '领带 / 丝巾', emoji: '🧣' },
            { name: '内衣', emoji: '🩲' },
            { name: '袜子', emoji: '🧦' }
          ]
        },
        {
          id: 'toiletries', name: '洗护 · 仪容', emoji: '🧴',
          items: [
            { name: '牙刷', emoji: '🪥' },
            { name: '洗面奶', emoji: '🧼' },
            { name: '面霜', emoji: '🫧' },
            { name: '香水', emoji: '🧪' },
            { name: '剃须刀', emoji: '🪒' },
            { name: '梳子', emoji: '🪮' }
          ]
        },
        {
          id: 'misc', name: '随身 · 应急', emoji: '🎒',
          items: [
            { name: '充电宝', emoji: '🔋' },
            { name: '水杯', emoji: '🥤' },
            { name: '雨伞', emoji: '☂️' },
            { name: '常用药', emoji: '💊' },
            { name: '纸巾', emoji: '🧻' }
          ]
        }
      ]
    },

    outdoor: {
      id: 'outdoor',
      name: '户外徒步',
      scene: 'mountain',
      photo: 'mountain',
      tagline: '登山鞋、冲锋衣、补给',
      categories: [
        {
          id: 'last', name: '最后拿', emoji: '🚪', last: true,
          items: [
            { name: '手机', emoji: '📱', essential: true },
            { name: '钥匙', emoji: '🔑', essential: true },
            { name: '现金', emoji: '💵', essential: true },
            { name: '充电宝', emoji: '🔋' }
          ]
        },
        {
          id: 'docs', name: '证件 · 保险', emoji: '💳',
          items: [
            { name: '身份证', emoji: '🪪', essential: true },
            { name: '现金', emoji: '💵', essential: true },
            { name: '保险单', emoji: '📄' },
            { name: '门票 / 预约', emoji: '🎫' }
          ]
        },
        {
          id: 'gear', name: '徒步装备', emoji: '🥾',
          items: [
            { name: '登山鞋', emoji: '🥾', essential: true },
            { name: '冲锋衣', emoji: '🧥', essential: true },
            { name: '背包', emoji: '🎒', essential: true },
            { name: '登山杖', emoji: '🦯' },
            { name: '头灯', emoji: '🔦' },
            { name: '雨衣', emoji: '🌧️' },
            { name: '保温杯', emoji: '🥤' }
          ]
        },
        {
          id: 'clothes', name: '保暖 · 衣物', emoji: '👕',
          items: [
            { name: '速干衣', emoji: '👕' },
            { name: '抓绒衣', emoji: '🧶' },
            { name: '登山裤', emoji: '👖' },
            { name: '内衣', emoji: '🩲' },
            { name: '袜子', emoji: '🧦' },
            { name: '手套', emoji: '🧤' },
            { name: '帽子', emoji: '🧢' }
          ]
        },
        {
          id: 'food', name: '食物 · 饮水', emoji: '🍫',
          items: [
            { name: '水壶', emoji: '💧', essential: true },
            { name: '能量棒', emoji: '🍫' },
            { name: '坚果', emoji: '🥜' },
            { name: '盐丸', emoji: '🧂' },
            { name: '应急口粮', emoji: '🍪' }
          ]
        },
        {
          id: 'safety', name: '药品 · 安全', emoji: '💊',
          items: [
            { name: '常用药', emoji: '💊', essential: true },
            { name: '创可贴', emoji: '🩹' },
            { name: '防晒霜', emoji: '☀️' },
            { name: '驱虫喷雾', emoji: '🦟' },
            { name: '暖宝宝', emoji: '🔥' }
          ]
        }
      ]
    }
  };

  /* 旧版本模板名映射，用于兼容已经保存在浏览器里的行程 */
  var TEMPLATE_ALIAS = {
    general: 'short',
    beach: 'long',
    mountain: 'outdoor'
  };

  /* 旧分类映射：目标模板里没有的分类改用这个 */
  var CATEGORY_ALIAS = {
    gear: 'clothes'
  };

  /* 自定义条目按名称猜一个图标，让方格中间也能可视化 */
  var EMOJI_HINTS = [
    [/(护照|签证)/, '🛂'],
    [/(身份证|证件)/, '🪪'],
    [/(银行|钱包|现金|钱)/, '💵'],
    [/(票|机票|车票)/, '🎫'],
    [/(酒店|民宿)/, '🏨'],
    [/(手机|电话)/, '📱'],
    [/(充电|电源|插头)/, '🔌'],
    [/(线)/, '🧵'],
    [/(耳机)/, '🎧'],
    [/(电脑|笔记本)/, '💻'],
    [/(相机)/, '📷'],
    [/(书|笔|本子)/, '📒'],
    [/(衣|衬衫|外套|冲锋衣)/, '👕'],
    [/(裤)/, '👖'],
    [/(洗衣)/, '🧺'],
    [/(泳衣|泳裤|比基尼)/, '🩱'],
    [/(泳镜)/, '🥽'],
    [/(裙)/, '👗'],
    [/(拖鞋)/, '🩴'],
    [/(鞋)/, '👟'],
    [/(袜)/, '🧦'],
    [/(帽)/, '🧢'],
    [/(围巾|丝巾|领带)/, '🧣'],
    [/(镜)/, '🕶️'],
    [/(手套)/, '🧤'],
    [/(伞|雨衣)/, '☂️'],
    [/(登山杖|拐杖)/, '🦯'],
    [/(头灯|手电)/, '🔦'],
    [/(暖宝宝|暖贴)/, '🔥'],
    [/(驱蚊|花露水|防蚊)/, '🦟'],
    [/(水杯|保温杯|水壶|杯)/, '🥤'],
    [/(药|片|胶囊|感冒|退烧|晕)/, '💊'],
    [/(创可贴|伤口)/, '🩹'],
    [/(口罩)/, '😷'],
    [/(防晒)/, '☀️'],
    [/(洗|皂|沐浴)/, '🧼'],
    [/(牙)/, '🪥'],
    [/(梳)/, '🪮'],
    [/(剃须)/, '🪒'],
    [/(纸|湿巾)/, '🧻'],
    [/(钥匙)/, '🔑'],
    [/(零食|饼干|吃)/, '🍫'],
    [/(水)/, '💧']
  ];

  var els = {};
  var state = null;
  var activeSheet = null;
  var sheetTrigger = null;
  var toastTimer = 0;
  var lastDeleted = null;
  var modalOnOk = null;
  var editing = false;
  var pendingCat = '';
  var newType = 'beach';
  var scrollRaf = 0;
  var dotIndex = -1;

  init();

  function init() {
    cacheEls();

    state = loadState();
    if (!state) {
      state = seedState();
      save();
    } else {
      var needsSave = state.needsSave;
      delete state.needsSave;
      if (needsSave) save();
    }
    if (!getTrip(state.activeTripId) && state.trips.length) {
      state.activeTripId = state.trips[0].id;
    }

    renderHome();
    bindEvents();

    // 直接打开 #trip=xxx 时进入对应清单
    var matched = location.hash.match(/^#trip=(.+)$/);
    if (matched && getTrip(decodeURIComponent(matched[1]))) {
      showDetail(decodeURIComponent(matched[1]));
    }
  }

  function cacheEls() {
    [
      'homeView', 'detailView', 'deck', 'deckPrev', 'deckNext', 'dots', 'homeSummary',
      'backBtn', 'moreBtn', 'detailKind', 'detailDest', 'detailWhen',
      'detailRemain', 'detailMeta', 'detailBar', 'detailBarFill', 'detailProgress', 'zoneList',
      'backdrop', 'addSheet', 'addClose', 'itemName', 'itemEmoji', 'catChips', 'itemEssential',
      'tripSheet', 'tripClose', 'tripDest', 'tripDepart', 'tripReturn', 'tripTransport',
      'newSheet', 'newClose', 'typeList', 'newDest',
      'menuSheet', 'menuClose', 'menuEditTrip', 'menuDuplicate', 'menuEditItems',
      'menuReset', 'menuBackup', 'menuDelete',
      'backupSheet', 'backupClose', 'exportBtn', 'importBtn', 'backupFile',
      'modalBackdrop', 'modalTitle', 'modalText', 'modalCancel', 'modalOk',
      'toast', 'toastText', 'toastUndo',
      'tabTrips', 'tabList', 'tabAdd'
    ].forEach(function (id) {
      els[id] = document.getElementById(id);
    });
  }

  /* ==================== 数据 ==================== */

  function seedState() {
    var trips = [
      makeTrip('short', '杭州 · 西湖', offsetDate(2, 9, 30), offsetDate(3, 18, 0), 'G7508'),
      makeTrip('long', '厦门 · 鼓浪屿', offsetDate(12, 10, 0), offsetDate(17, 18, 30), 'G1652'),
      makeTrip('business', '上海 · 出差', offsetDate(24, 8, 30), offsetDate(26, 20, 10), 'MU5108')
    ];
    return { version: 3, trips: trips, activeTripId: trips[0].id };
  }

  function resolveTemplateId(id) {
    if (TEMPLATES[id]) return id;
    if (TEMPLATE_ALIAS[id] && TEMPLATES[TEMPLATE_ALIAS[id]]) return TEMPLATE_ALIAS[id];
    return 'short';
  }

  function makeTrip(templateId, dest, depart, returnAt, transport) {
    var template = TEMPLATES[resolveTemplateId(templateId)];
    var items = [];

    template.categories.forEach(function (cat) {
      cat.items.forEach(function (item, index) {
        items.push({
          id: cat.id + '-' + index,
          catId: cat.id,
          name: item.name,
          emoji: item.emoji,
          essential: !!item.essential
        });
      });
    });

    return {
      id: uid(),
      templateId: template.id,
      dest: dest || '',
      depart: depart || '',
      returnAt: returnAt || '',
      transport: transport || '',
      items: items,
      checked: {}
    };
  }

  function offsetDate(days, hour, minute) {
    var date = new Date();
    date.setDate(date.getDate() + days);
    date.setHours(hour, minute, 0, 0);
    return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate()) +
      'T' + pad(hour) + ':' + pad(minute);
  }

  function uid() {
    return 't' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  }

  function lastCategory(template) {
    for (var i = 0; i < template.categories.length; i++) {
      if (template.categories[i].last) return template.categories[i];
    }
    return null;
  }

  // 旧数据没有「最后拿」栏时补上默认项
  function ensureLastItems(trip, template) {
    var lastCat = lastCategory(template);
    if (!lastCat) return;

    var has = trip.items.some(function (item) { return item.catId === lastCat.id; });
    if (has) return;

    lastCat.items.forEach(function (item, index) {
      trip.items.push({
        id: lastCat.id + '-' + index,
        catId: lastCat.id,
        name: item.name,
        emoji: item.emoji,
        essential: !!item.essential
      });
    });
  }

  function loadState() {
    var raw;
    try {
      raw = localStorage.getItem(STORAGE_KEY);
    } catch (err) {
      return null;
    }
    if (!raw) return null;

    try {
      var data = JSON.parse(raw);
      if (!data || !Array.isArray(data.trips)) return null;

      var needsSave = data.version !== 3;

      var trips = data.trips.filter(function (trip) {
        return trip && typeof trip.id === 'string' && Array.isArray(trip.items);
      }).map(function (trip) {
        var templateId = resolveTemplateId(trip.templateId);
        var template = TEMPLATES[templateId];
        var catIds = {};
        template.categories.forEach(function (cat) { catIds[cat.id] = true; });
        var fallbackCat = template.categories.filter(function (cat) { return !cat.last; })[0].id;

        var normalized = {
          id: trip.id,
          templateId: templateId,
          dest: typeof trip.dest === 'string' ? trip.dest : '',
          depart: typeof trip.depart === 'string' ? trip.depart : '',
          returnAt: typeof trip.returnAt === 'string' ? trip.returnAt : '',
          transport: typeof trip.transport === 'string' ? trip.transport : '',
          checked: isObject(trip.checked) ? trip.checked : {},
          items: trip.items.filter(function (item) {
            return item && typeof item.id === 'string' && typeof item.name === 'string' && typeof item.catId === 'string';
          }).map(function (item) {
            var catId = item.catId;
            if (!catIds[catId]) {
              var alias = CATEGORY_ALIAS[catId];
              catId = alias && catIds[alias] ? alias : fallbackCat;
            }
            return {
              id: item.id,
              catId: catId,
              name: item.name,
              emoji: typeof item.emoji === 'string' && item.emoji ? item.emoji : '✨',
              essential: !!item.essential
            };
          })
        };

        ensureLastItems(normalized, template);
        return normalized;
      });

      trips.forEach(function (trip) {
        var hasLast = trip.items.some(function (item) { return item.catId === 'last'; });
        if (!hasLast) needsSave = true;
      });

      return {
        version: 3,
        trips: trips,
        activeTripId: typeof data.activeTripId === 'string' ? data.activeTripId : '',
        needsSave: needsSave
      };
    } catch (err) {
      return null;
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      /* 隐私模式下写入失败也不影响使用 */
    }
  }

  function isObject(value) {
    return !!value && typeof value === 'object' && !Array.isArray(value);
  }

  function getTrip(id) {
    for (var i = 0; i < state.trips.length; i++) {
      if (state.trips[i].id === id) return state.trips[i];
    }
    return null;
  }

  function currentTrip() {
    return getTrip(state.activeTripId) || state.trips[0] || null;
  }

  function templateOf(trip) {
    return (trip && TEMPLATES[trip.templateId]) || TEMPLATES.short;
  }

  // 「最后拿」是出门前的复核栏，不计入打包总进度
  function packingItems(trip) {
    return trip.items.filter(function (item) { return item.catId !== 'last'; });
  }

  function countTotal(trip) {
    return packingItems(trip).length;
  }

  function countDone(trip) {
    return packingItems(trip).filter(function (item) { return !!trip.checked[item.id]; }).length;
  }

  /* ==================== 主界面 ==================== */

  function renderHome(smooth) {
    var html = state.trips.map(renderSlide).join('');
    html += renderNewSlide();
    els.deck.innerHTML = html;

    // 按当前行程画圆点，再滚到对应的卡片，避免初始化时被滚动位置覆盖
    var activeIndex = 0;
    state.trips.forEach(function (trip, index) {
      if (trip.id === state.activeTripId) activeIndex = index;
    });
    paintDots(activeIndex);
    renderHomeSummary();
    centerOnActive(smooth);
  }

  function renderHomeSummary() {
    if (!state.trips.length) {
      els.homeSummary.textContent = '还没有行程 · 点下方 + 新建一趟';
      return;
    }

    var trip = getTrip(state.activeTripId) || state.trips[0];
    var text = state.trips.length + ' 趟行程';

    if (trip) {
      var total = countTotal(trip);
      if (!total) text += ' · 这趟清单还空着';
      else {
        var remain = total - countDone(trip);
        text += remain ? ' · 这趟还差 ' + remain + ' 件' : ' · 这趟已经齐了';
      }
    }

    els.homeSummary.textContent = text;
  }

  function renderSlide(trip) {
    var template = templateOf(trip);
    var total = countTotal(trip);
    var done = countDone(trip);
    var percent = total ? Math.round((done / total) * 100) : 0;
    var allDone = total > 0 && done === total;
    var days = daysToDepart(trip);
    var countdown = countdownText(days);

    return '' +
      '<article class="slide' + (allDone ? ' is-complete' : '') + '" data-trip="' + trip.id + '" data-scene="' + template.scene + '">' +
      '<img class="slide-photo" src="assets/' + template.photo + '.jpg" alt="" draggable="false">' +
        '<div class="slide-shade"></div>' +
        '<div class="slide-body">' +
          '<span class="slide-tag">' + template.name + '</span>' +
          (countdown ? '<span class="slide-badge">' + countdown + '</span>' : '') +
          '<h2 class="slide-dest">' + escapeHtml(trip.dest || template.name) + '</h2>' +
          '<p class="slide-when">' + escapeHtml(whenText(trip)) + '</p>' +
          '<div class="slide-line"><i style="width:' + percent + '%"></i></div>' +
          '<div class="slide-foot">' +
            '<span class="slide-count">' +
              (!total ? '清单还是空的' : allDone ? '全部带齐了' : '已带 ' + done + ' / ' + total) +
            '</span>' +
            '<button type="button" class="slide-open">打开清单</button>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="slide-menu" data-action="trip-menu" aria-label="这趟旅行的更多操作">⋯</button>' +
      '</article>';
  }

  // 距离出发还有几天，没有出发时间时返回 null
  function daysToDepart(trip) {
    var depart = parseDate(trip.depart);
    if (!depart) return null;

    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var start = new Date(depart.getFullYear(), depart.getMonth(), depart.getDate());
    return Math.round((start - today) / 86400000);
  }

  function countdownText(days) {
    if (days === null) return '';
    if (days === 0) return '今天出发';
    if (days === 1) return '明天出发';
    if (days > 1) return days + ' 天后出发';
    if (days === -1) return '昨天出发';
    return Math.abs(days) + ' 天前出发';
  }

  function renderNewSlide() {
    return '' +
      '<button type="button" class="slide slide-new" data-action="new-trip">' +
        '<span class="new-plus">+</span>' +
        '<span class="new-title">新建一趟旅行</span>' +
        '<span class="new-sub">选一种出行类型</span>' +
      '</button>';
  }

  function whenText(trip) {
    var depart = shortDate(trip.depart);
    var back = shortDate(trip.returnAt);
    if (depart && back) return depart + ' — ' + back;
    if (depart) return depart + ' 出发';
    return '出发时间待定';
  }

  function centerOnActive(smooth) {
    if (!state.trips.length) return;

    var slide = els.deck.querySelector('[data-trip="' + state.activeTripId + '"]');
    if (!slide) return;

    var pad = parseFloat(getComputedStyle(els.deck).paddingLeft) || 0;
    els.deck.scrollTo({
      left: Math.max(0, slide.offsetLeft - pad),
      behavior: smooth ? 'smooth' : 'auto'
    });
  }

  function updateDots() {
    var pad = parseFloat(getComputedStyle(els.deck).paddingLeft) || 0;
    var left = els.deck.scrollLeft;
    var slides = els.deck.querySelectorAll('.slide[data-trip]');
    var best = 0;
    var bestDist = Infinity;

    Array.prototype.forEach.call(slides, function (slide, index) {
      var dist = Math.abs(slide.offsetLeft - pad - left);
      if (dist < bestDist) {
        bestDist = dist;
        best = index;
      }
    });

    if (best === dotIndex) return;
    paintDots(best);

    var trip = state.trips[best];
    if (trip && trip.id !== state.activeTripId) {
      state.activeTripId = trip.id;
      save();
      renderHomeSummary();
    }
  }

  // 只画圆点与左右箭头状态，不改当前行程
  function paintDots(index) {
    var dots = '';
    for (var i = 0; i < state.trips.length; i++) {
      dots += '<i class="' + (i === index ? 'on' : '') + '"></i>';
    }
    els.dots.innerHTML = dots;
    els.deckPrev.disabled = index <= 0;
    els.deckNext.disabled = index >= state.trips.length - 1;
    dotIndex = index;
  }

  function scrollDeck(direction) {
    var slide = els.deck.querySelector('.slide');
    if (!slide) return;
    var step = slide.getBoundingClientRect().width + 12;
    els.deck.scrollBy({ left: direction * step, behavior: 'smooth' });
  }

  function onDeckClick(event) {
    if (event.target.closest('[data-action="new-trip"]')) {
      openNewSheet();
      return;
    }
    var menuBtn = event.target.closest('[data-action="trip-menu"]');
    if (menuBtn) {
      var card = menuBtn.closest('.slide[data-trip]');
      if (card) openTripMenu(card.dataset.trip);
      return;
    }
    var slide = event.target.closest('.slide[data-trip]');
    if (slide) enterDetail(slide.dataset.trip);
  }

  /* ==================== 清单页 ==================== */

  function enterDetail(id) {
    var trip = getTrip(id);
    if (!trip) return;

    state.activeTripId = id;
    save();

    if (location.hash !== '#trip=' + id) {
      try {
        history.pushState({ trip: id }, '', '#trip=' + id);
      } catch (err) {
        location.hash = '#trip=' + id;
      }
    }
    showDetail(id);
  }

  function showDetail(id) {
    var trip = getTrip(id);
    if (!trip) return;

    state.activeTripId = id;
    editing = false;
    els.detailView.classList.remove('is-editing');
    els.homeView.hidden = true;
    els.detailView.hidden = false;
    setTab('list');
    renderDetail();
    hideToast();
    window.scrollTo(0, 0);
  }

  function exitDetail() {
    if (/^#trip=/.test(location.hash)) {
      if (history.state && history.state.trip) {
        history.back();
        return;
      }
      try {
        history.replaceState(null, '', location.pathname + location.search);
      } catch (err) {
        /* 忽略 */
      }
    }
    showHome();
  }

  function showHome() {
    els.detailView.hidden = true;
    els.homeView.hidden = false;
    editing = false;
    setTab('trips');
    renderHome();
    window.scrollTo(0, 0);
  }

  function setTab(name) {
    var onTrips = name === 'trips';
    els.tabTrips.classList.toggle('is-active', onTrips);
    els.tabList.classList.toggle('is-active', !onTrips);
    els.tabTrips.setAttribute('aria-current', onTrips ? 'page' : 'false');
    els.tabList.setAttribute('aria-current', onTrips ? 'false' : 'page');
  }

  function renderDetail() {
    var trip = currentTrip();
    if (!trip) {
      showHome();
      return;
    }

    var template = templateOf(trip);
    els.detailKind.textContent = template.name + ' · 共 ' + countTotal(trip) + ' 件';
    els.detailDest.textContent = trip.dest || template.name;

    var when = detailWhenText(trip);
    els.detailWhen.hidden = !when;
    els.detailWhen.textContent = when;

    renderDetailProgress();
    renderZones();
  }

  function renderDetailProgress() {
    var trip = currentTrip();
    if (!trip) return;

    var items = packingItems(trip);
    var total = items.length;
    var done = countDone(trip);
    var remaining = total - done;
    var essentialLeft = items.filter(function (item) {
      return item.essential && !trip.checked[item.id];
    }).length;

    if (!total) {
      els.detailRemain.textContent = '清单还是空的';
      els.detailMeta.textContent = '用下面的方格加第一件';
    } else if (!remaining) {
      els.detailRemain.textContent = '全部带齐了';
      els.detailMeta.textContent = '共 ' + total + ' 件 · 可以出发';
    } else {
      els.detailRemain.textContent = '还差 ' + remaining + ' 件';
      els.detailMeta.textContent = '已带 ' + done + ' / ' + total +
        (essentialLeft ? ' · 必带还差 ' + essentialLeft : ' · 必带已齐');
    }

    var percent = total ? Math.round((done / total) * 100) : 0;
    els.detailBarFill.style.width = percent + '%';
    els.detailBar.setAttribute('aria-valuenow', String(percent));
    els.detailProgress.classList.toggle('is-complete', total > 0 && done === total);
  }

  function renderZones() {
    var trip = currentTrip();
    if (!trip) return;

    var template = templateOf(trip);
    var keepScroll = window.scrollY;
    var html = '';

    template.categories.forEach(function (cat) {
      if (cat.last) html += renderLastPick(trip, cat);
    });
    template.categories.forEach(function (cat) {
      if (!cat.last) html += renderZone(trip, cat);
    });

    els.zoneList.innerHTML = html;
    els.detailView.classList.toggle('is-editing', editing);
    window.scrollTo(0, keepScroll);
  }

  // 出门前的复核栏：不计入上方总进度
  function renderLastPick(trip, cat) {
    var items = trip.items.filter(function (item) { return item.catId === cat.id; });
    var done = items.filter(function (item) { return !!trip.checked[item.id]; }).length;

    return '' +
      '<section class="last-pick' + (items.length && done === items.length ? ' is-done' : '') + '" data-zone="' + cat.id + '">' +
        '<div class="last-head">' +
          '<span class="last-icon" aria-hidden="true">' + cat.emoji + '</span>' +
          '<div class="last-copy">' +
            '<h3>最后拿</h3>' +
            '<p>提包出门前的最后一步</p>' +
          '</div>' +
          '<span class="zone-count">' + done + ' / ' + items.length + '</span>' +
        '</div>' +
        '<div class="last-chips">' +
          items.map(function (item) {
            var checked = !!trip.checked[item.id];
            return '' +
              '<div class="last-chip' + (checked ? ' is-checked' : '') + '" data-id="' + item.id + '">' +
                '<button type="button" class="last-chip-main" data-action="toggle" aria-pressed="' + checked + '" aria-label="' + escapeHtml(item.name) + '">' +
                  '<span class="last-tick" aria-hidden="true">✓</span>' +
                  '<span>' + escapeHtml(item.name) + '</span>' +
                '</button>' +
                '<button type="button" class="last-del" data-action="delete" aria-label="移除' + escapeHtml(item.name) + '">×</button>' +
              '</div>';
          }).join('') +
          '<button type="button" class="last-add" data-action="add" data-cat="' + cat.id + '">+ 添加</button>' +
        '</div>' +
      '</section>';
  }

  function renderZone(trip, cat) {
    var items = trip.items.filter(function (item) { return item.catId === cat.id; });
    var done = items.filter(function (item) { return !!trip.checked[item.id]; }).length;

    return '' +
      '<section class="zone' + (items.length && done === items.length ? ' is-done' : '') + '" data-zone="' + cat.id + '">' +
        '<div class="zone-head">' +
          '<span class="zone-emoji" aria-hidden="true">' + cat.emoji + '</span>' +
          '<h3>' + cat.name + '</h3>' +
          '<span class="zone-count">' + done + ' / ' + items.length + '</span>' +
        '</div>' +
        '<div class="tiles">' +
          items.map(function (item) { return renderTile(trip, item); }).join('') +
          '<button type="button" class="tile-add" data-action="add" data-cat="' + cat.id + '" aria-label="往' + cat.name + '加一件">' +
            '<span class="add-mark" aria-hidden="true">+</span>' +
            '<span class="add-text">添加</span>' +
          '</button>' +
        '</div>' +
      '</section>';
  }

  function renderTile(trip, item) {
    var checked = !!trip.checked[item.id];
    var label = item.name + (item.essential ? '（必带）' : '');

    return '' +
      '<div class="tile' + (checked ? ' is-checked' : '') + '" data-id="' + item.id + '">' +
        '<button type="button" class="tile-main" data-action="toggle" aria-pressed="' + checked + '" aria-label="' + escapeHtml(label) + '">' +
          '<span class="tile-icon" aria-hidden="true">' + item.emoji + '</span>' +
          '<span class="tile-name">' + escapeHtml(item.name) + '</span>' +
        '</button>' +
        (item.essential ? '<span class="tile-flag" aria-hidden="true">必</span>' : '') +
        '<span class="tile-check" aria-hidden="true">✓</span>' +
        '<button type="button" class="tile-del" data-action="delete" aria-label="移除' + escapeHtml(item.name) + '">×</button>' +
      '</div>';
  }

  function onZonesClick(event) {
    var del = event.target.closest('[data-action="delete"]');
    if (del) {
      var holder = del.closest('.tile, .last-chip');
      if (holder) deleteItem(holder.dataset.id);
      return;
    }

    var add = event.target.closest('[data-action="add"]');
    if (add) {
      openAddSheet(add.dataset.cat);
      return;
    }

    var main = event.target.closest('[data-action="toggle"]');
    if (!main) return;

    if (editing) {
      showToast('点条目右上角的 × 移除');
      return;
    }

    var row = main.closest('.tile, .last-chip');
    if (row) toggleItem(row);
  }

  function toggleItem(tileEl) {
    var trip = currentTrip();
    var id = tileEl.dataset.id;
    var item = null;

    for (var i = 0; i < trip.items.length; i++) {
      if (trip.items[i].id === id) { item = trip.items[i]; break; }
    }
    if (!item) return;

    var checked = !trip.checked[id];
    if (checked) trip.checked[id] = true;
    else delete trip.checked[id];

    tileEl.classList.toggle('is-checked', checked);
    var mainButton = tileEl.querySelector('[data-action="toggle"]');
    if (mainButton) mainButton.setAttribute('aria-pressed', String(checked));

    updateZoneCount(item.catId);
    renderDetailProgress();
    save();

    if (checked && navigator.vibrate) {
      try { navigator.vibrate(8); } catch (err) { /* 不支持震动时忽略 */ }
    }
  }

  function updateZoneCount(catId) {
    var section = els.zoneList.querySelector('[data-zone="' + catId + '"]');
    if (!section) return;

    var trip = currentTrip();
    var items = trip.items.filter(function (item) { return item.catId === catId; });
    var done = items.filter(function (item) { return !!trip.checked[item.id]; }).length;

    section.querySelector('.zone-count').textContent = done + ' / ' + items.length;
    section.classList.toggle('is-done', items.length > 0 && done === items.length);
  }

  function deleteItem(id) {
    var trip = currentTrip();
    var index = -1;

    for (var i = 0; i < trip.items.length; i++) {
      if (trip.items[i].id === id) { index = i; break; }
    }
    if (index < 0) return;

    var item = trip.items[index];
    lastDeleted = {
      tripId: trip.id,
      item: item,
      index: index,
      checked: !!trip.checked[id]
    };

    trip.items.splice(index, 1);
    delete trip.checked[id];
    save();

    renderDetail();
    showToast('已移除「' + item.name + '」', true);
  }

  function undoDelete() {
    if (!lastDeleted) return;

    var trip = getTrip(lastDeleted.tripId);
    if (!trip) {
      hideToast();
      return;
    }

    trip.items.splice(lastDeleted.index, 0, lastDeleted.item);
    if (lastDeleted.checked) trip.checked[lastDeleted.item.id] = true;
    lastDeleted = null;

    save();
    renderDetail();
    hideToast();
    showToast('已放回清单');
  }

  /* ==================== 添加条目 ==================== */

  function openAddSheet(catId) {
    var trip = currentTrip();
    if (!trip) return;

    var template = templateOf(trip);
    var known = template.categories.some(function (cat) { return cat.id === catId; });
    var fallbackCat = template.categories.filter(function (cat) { return !cat.last; })[0].id;
    pendingCat = known ? catId : fallbackCat;

    els.addSheet.reset();
    els.itemEmoji.value = '';
    buildCatChips();
    updateEmojiPreview();
    openSheet(els.addSheet, null, '#itemName');
  }

  // 取用户输入的第一个字符（emoji 组合算一个）
  function firstGrapheme(text) {
    text = String(text == null ? '' : text);
    if (!text) return '';

    if (window.Intl && typeof Intl.Segmenter === 'function') {
      var iterator = new Intl.Segmenter('zh', { granularity: 'grapheme' }).segment(text)[Symbol.iterator]();
      var first = iterator.next();
      if (first.done || !first.value) return '';
      return typeof first.value === 'string' ? first.value : first.value.segment;
    }
    return Array.from(text)[0] || '';
  }

  function onEmojiInput() {
    var first = firstGrapheme(els.itemEmoji.value);
    if (els.itemEmoji.value !== first) els.itemEmoji.value = first;
  }

  // 图标输入框为空时提示；只有在写了物品名之后才显示自动猜测的结果
  function updateEmojiPreview() {
    var trip = currentTrip();
    var name = els.itemName.value.trim();
    var guess = (name && trip) ? pickEmoji(name, trip) : '';
    els.itemEmoji.placeholder = guess || '＋';
  }

  function buildCatChips() {
    var trip = currentTrip();
    var template = templateOf(trip);

    els.catChips.innerHTML = template.categories.map(function (cat) {
      return '<button type="button" class="chip" data-cat="' + cat.id + '">' + cat.emoji + ' ' + cat.name + '</button>';
    }).join('');

    syncChips();
  }

  function syncChips() {
    Array.prototype.forEach.call(els.catChips.children, function (chip) {
      var active = chip.dataset.cat === pendingCat;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-pressed', String(active));
    });
  }

  function onChipsClick(event) {
    var chip = event.target.closest('.chip');
    if (!chip) return;
    pendingCat = chip.dataset.cat;
    syncChips();
    updateEmojiPreview();
  }

  function onAddSubmit(event) {
    event.preventDefault();

    var trip = currentTrip();
    if (!trip) return;

    var name = els.itemName.value.trim();
    if (!name) {
      els.itemName.classList.remove('shake');
      void els.itemName.offsetWidth;
      els.itemName.classList.add('shake');
      els.itemName.focus();
      return;
    }

    var customEmoji = firstGrapheme(els.itemEmoji.value);

    var item = {
      id: 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 4),
      catId: pendingCat,
      name: name,
      emoji: customEmoji || pickEmoji(name, trip),
      essential: els.itemEssential.checked
    };

    trip.items.push(item);
    save();

    closeSheet();
    renderDetail();
    showToast('已加入「' + name + '」');

    requestAnimationFrame(function () {
      var tile = els.zoneList.querySelector('[data-id="' + item.id + '"]');
      if (!tile) return;
      tile.scrollIntoView({ behavior: 'smooth', block: 'center' });
      var shape = tile.querySelector('.tile-main, .last-chip-main');
      if (shape) {
        shape.classList.add('just-added');
        setTimeout(function () { shape.classList.remove('just-added'); }, 1500);
      }
    });
  }

  function pickEmoji(name, trip) {
    for (var i = 0; i < EMOJI_HINTS.length; i++) {
      if (EMOJI_HINTS[i][0].test(name)) return EMOJI_HINTS[i][1];
    }

    var template = templateOf(trip);
    for (var j = 0; j < template.categories.length; j++) {
      if (template.categories[j].id === pendingCat) return template.categories[j].emoji;
    }
    return '✨';
  }

  /* ==================== 出行信息 ==================== */

  function openTripSheet() {
    var trip = currentTrip();
    if (!trip) return;

    els.tripDest.value = trip.dest;
    els.tripDepart.value = trip.depart;
    els.tripReturn.value = trip.returnAt;
    els.tripTransport.value = trip.transport;

    openSheet(els.tripSheet, els.moreBtn, '#tripDest');
  }

  function onTripSubmit(event) {
    event.preventDefault();

    var trip = currentTrip();
    if (!trip) return;

    trip.dest = els.tripDest.value.trim();
    trip.depart = els.tripDepart.value;
    trip.returnAt = els.tripReturn.value;
    trip.transport = els.tripTransport.value.trim();
    save();

    closeSheet();
    renderHome();
    renderDetail();
    showToast('出行信息已保存');
  }

  /* ==================== 新建旅行 ==================== */

  function openNewSheet() {
    newType = newType && TEMPLATES[newType] ? newType : 'short';
    els.newDest.value = '';
    renderTypeList();
    openSheet(els.newSheet, null);
  }

  function renderTypeList() {
    els.typeList.innerHTML = Object.keys(TEMPLATES).map(function (id) {
      var template = TEMPLATES[id];
      return '' +
        '<button type="button" class="type' + (id === newType ? ' is-active' : '') + '" data-type="' + id + '" aria-pressed="' + (id === newType) + '">' +
          '<span class="type-emoji" aria-hidden="true">' + templateEmoji(id) + '</span>' +
          '<span class="type-name">' + template.name + '</span>' +
          '<span class="type-sub">' + template.tagline + '</span>' +
        '</button>';
    }).join('');
  }

  function templateEmoji(id) {
    return { short: '🎒', long: '🧳', business: '💼', outdoor: '🥾' }[id] || '🧳';
  }

  function onTypePick(event) {
    var type = event.target.closest('.type');
    if (!type) return;
    newType = type.dataset.type;
    renderTypeList();
  }

  function onNewSubmit(event) {
    event.preventDefault();

    var template = TEMPLATES[newType] || TEMPLATES.general;
    var trip = makeTrip(template.id, els.newDest.value.trim(), '', '', '');

    state.trips.push(trip);
    state.activeTripId = trip.id;
    save();

    closeSheet();
    renderHome(true);
    showToast('新旅行建好了，点卡片开始打包');
  }

  /* ==================== 清单菜单 ==================== */

  function openMenu() {
    els.menuEditItems.hidden = false;
    els.menuReset.hidden = false;
    els.menuEditItems.textContent = editing ? '结束整理' : '整理条目';
    menuTitle().textContent = '这趟旅行';
    openSheet(els.menuSheet, els.moreBtn);
  }

  function menuTitle() {
    return els.menuSheet.querySelector('.sheet-head h2');
  }

  // 主界面卡片上的「⋯」：直接管理这一趟（整理条目、清空勾选只在清单页才有意义）
  function openTripMenu(tripId) {
    var trip = getTrip(tripId);
    if (!trip) return;

    state.activeTripId = trip.id;
    save();

    els.menuEditItems.hidden = true;
    els.menuReset.hidden = true;
    menuTitle().textContent = trip.dest || templateOf(trip).name;
    openSheet(els.menuSheet, null);
  }

  function toggleEditing() {
    editing = !editing;
    els.detailView.classList.toggle('is-editing', editing);
    closeSheet();
    showToast(editing ? '点方格右上角的 × 移除条目' : '整理完成');
  }

  function askReset() {
    openModal({
      title: '重新打包？',
      text: '所有勾选会清空，清单里的条目都保留。',
      ok: '清空勾选',
      onOk: function () {
        var trip = currentTrip();
        if (!trip) return;
        trip.checked = {};
        save();
        renderDetail();
        showToast('已清空勾选，重新打包');
      }
    });
  }

  function askDeleteTrip() {
    var trip = currentTrip();
    if (!trip) return;

    var name = trip.dest || templateOf(trip).name;
    openModal({
      title: '删除这趟旅行？',
      text: '「' + name + '」的清单和勾选都会删掉，不能恢复。',
      ok: '删除',
      onOk: function () {
        var index = state.trips.indexOf(trip);
        if (index > -1) state.trips.splice(index, 1);
        state.activeTripId = state.trips[0] ? state.trips[0].id : '';
        save();

        els.detailView.hidden = true;
        els.homeView.hidden = false;
        editing = false;
        try {
          history.replaceState(null, '', location.pathname + location.search);
        } catch (err) {
          /* 忽略 */
        }
        renderHome();
        window.scrollTo(0, 0);
        showToast('已删除这趟旅行');
      }
    });
  }

  function duplicateTrip() {
    var trip = currentTrip();
    if (!trip) return;

    var copy = {
      id: uid(),
      templateId: trip.templateId,
      dest: trip.dest ? trip.dest + ' · 副本' : '',
      depart: '',
      returnAt: '',
      transport: '',
      items: trip.items.map(function (item) {
        return {
          id: item.id,
          catId: item.catId,
          name: item.name,
          emoji: item.emoji,
          essential: item.essential
        };
      }),
      checked: {}
    };

    var index = state.trips.indexOf(trip);
    state.trips.splice(index + 1, 0, copy);
    state.activeTripId = copy.id;
    save();

    closeSheet(false);
    els.detailView.hidden = true;
    els.homeView.hidden = false;
    editing = false;
    try {
      history.replaceState(null, '', location.pathname + location.search);
    } catch (err) {
      /* 忽略 */
    }
    setTab('trips');
    renderHome(true);
    window.scrollTo(0, 0);
    showToast('已复制一趟，滑动看看');
  }

  /* ==================== 备份与恢复 ==================== */

  function openBackupSheet() {
    openSheet(els.backupSheet, els.moreBtn);
  }

  function exportBackup() {
    var payload = {
      version: 3,
      exportedAt: new Date().toISOString(),
      activeTripId: state.activeTripId,
      trips: state.trips
    };

    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = '别漏行李备份-' + dateStamp() + '.json';
    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
    closeSheet();
    showToast('备份已导出');
  }

  function onBackupFileChange() {
    var file = els.backupFile.files && els.backupFile.files[0];
    if (!file) return;

    var reader = new FileReader();
    reader.onload = function () {
      var text = String(reader.result || '');
      els.backupFile.value = '';

      openModal({
        title: '恢复这份备份？',
        text: '会覆盖这台设备上现有的所有行程和勾选。',
        ok: '恢复',
        onOk: function () {
          try {
            var data = JSON.parse(text);
            if (!data || !Array.isArray(data.trips)) throw new Error('bad backup');

            localStorage.setItem(STORAGE_KEY, JSON.stringify({
              version: 3,
              trips: data.trips,
              activeTripId: typeof data.activeTripId === 'string' ? data.activeTripId : ''
            }));
            location.reload();
          } catch (err) {
            showToast('文件格式不对，没能恢复');
          }
        }
      });
    };
    reader.readAsText(file);
  }

  function dateStamp() {
    var now = new Date();
    return now.getFullYear() + pad(now.getMonth() + 1) + pad(now.getDate());
  }

  /* ==================== 面板与弹窗 ==================== */

  function openSheet(panel, trigger, focusSelector) {
    if (activeSheet && activeSheet !== panel) closeSheet(false);

    activeSheet = panel;
    sheetTrigger = trigger || null;
    panel.classList.add('is-open');
    els.backdrop.classList.add('is-open');
    document.body.classList.add('sheet-open');

    if (focusSelector) {
      setTimeout(function () {
        var field = panel.querySelector(focusSelector);
        if (field) field.focus({ preventScroll: true });
      }, 340);
    }
  }

  function closeSheet(restoreFocus) {
    if (!activeSheet) return;

    activeSheet.classList.remove('is-open');
    activeSheet = null;
    els.backdrop.classList.remove('is-open');
    document.body.classList.remove('sheet-open');

    var trigger = sheetTrigger;
    sheetTrigger = null;

    // 程序化聚焦时不让按钮出现键盘焦点框
    if (restoreFocus !== false && trigger) {
      trigger.classList.add('quiet-focus');
      trigger.focus({ preventScroll: true });
      trigger.addEventListener('blur', function onBlur() {
        trigger.classList.remove('quiet-focus');
        trigger.removeEventListener('blur', onBlur);
      });
    }
  }

  function openModal(config) {
    els.modalTitle.textContent = config.title;
    els.modalText.textContent = config.text;
    els.modalOk.textContent = config.ok || '确定';
    modalOnOk = config.onOk || null;
    els.modalBackdrop.hidden = false;
    els.modalOk.focus();
  }

  function closeModal() {
    els.modalBackdrop.hidden = true;
    modalOnOk = null;
  }

  function onModalOk() {
    var action = modalOnOk;
    closeModal();
    if (action) action();
  }

  /* ==================== 提示条 ==================== */

  function showToast(text, withUndo) {
    if (!withUndo) lastDeleted = null;

    clearTimeout(toastTimer);
    els.toastText.textContent = text;
    els.toastUndo.hidden = !withUndo;
    els.toast.classList.add('is-visible');
    toastTimer = setTimeout(hideToast, withUndo ? 5200 : 2800);
  }

  function hideToast() {
    clearTimeout(toastTimer);
    els.toast.classList.remove('is-visible');
    els.toastUndo.hidden = true;
    lastDeleted = null;
  }

  /* ==================== 事件 ==================== */

  function bindEvents() {
    els.deck.addEventListener('click', onDeckClick);

    els.deck.addEventListener('scroll', function () {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(function () {
        scrollRaf = 0;
        updateDots();
      });
    }, { passive: true });

    els.deckPrev.addEventListener('click', function () { scrollDeck(-1); });
    els.deckNext.addEventListener('click', function () { scrollDeck(1); });

    els.backBtn.addEventListener('click', exitDetail);
    els.moreBtn.addEventListener('click', openMenu);
    els.zoneList.addEventListener('click', onZonesClick);

    els.tabTrips.addEventListener('click', function () {
      if (!els.detailView.hidden) exitDetail();
      else centerOnActive(true);
    });
    els.tabList.addEventListener('click', function () {
      if (!els.detailView.hidden) return;
      var trip = currentTrip();
      if (trip) enterDetail(trip.id);
      else openNewSheet();
    });
    els.tabAdd.addEventListener('click', function () {
      if (els.detailView.hidden) openNewSheet();
      else openAddSheet('');
    });

    els.addSheet.addEventListener('submit', onAddSubmit);
    els.addClose.addEventListener('click', function () { closeSheet(); });
    els.catChips.addEventListener('click', onChipsClick);
    els.itemEmoji.addEventListener('input', onEmojiInput);
    els.itemName.addEventListener('input', updateEmojiPreview);

    els.tripSheet.addEventListener('submit', onTripSubmit);
    els.tripClose.addEventListener('click', function () { closeSheet(); });

    els.newSheet.addEventListener('submit', onNewSubmit);
    els.newClose.addEventListener('click', function () { closeSheet(); });
    els.typeList.addEventListener('click', onTypePick);

    els.menuClose.addEventListener('click', function () { closeSheet(); });
    els.menuEditTrip.addEventListener('click', function () {
      closeSheet(false);
      openTripSheet();
    });
    els.menuDuplicate.addEventListener('click', function () {
      closeSheet(false);
      duplicateTrip();
    });
    els.menuEditItems.addEventListener('click', toggleEditing);
    els.menuReset.addEventListener('click', function () {
      closeSheet(false);
      askReset();
    });
    els.menuBackup.addEventListener('click', function () {
      closeSheet(false);
      openBackupSheet();
    });
    els.menuDelete.addEventListener('click', function () {
      closeSheet(false);
      askDeleteTrip();
    });

    els.backupClose.addEventListener('click', function () { closeSheet(); });
    els.exportBtn.addEventListener('click', exportBackup);
    els.importBtn.addEventListener('click', function () { els.backupFile.click(); });
    els.backupFile.addEventListener('change', onBackupFileChange);

    els.backdrop.addEventListener('click', function () { closeSheet(); });

    els.modalCancel.addEventListener('click', closeModal);
    els.modalOk.addEventListener('click', onModalOk);
    els.modalBackdrop.addEventListener('click', function (event) {
      if (event.target === els.modalBackdrop) closeModal();
    });

    els.toastUndo.addEventListener('click', undoDelete);

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        if (!els.modalBackdrop.hidden) closeModal();
        else if (activeSheet) closeSheet();
        return;
      }

      // 桌面端用左右方向键切换行程卡
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      if (!els.detailView.hidden) return;
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) return;

      scrollDeck(event.key === 'ArrowLeft' ? -1 : 1);
    });

    window.addEventListener('popstate', function () {
      var matched = location.hash.match(/^#trip=(.+)$/);
      if (matched && getTrip(decodeURIComponent(matched[1]))) {
        showDetail(decodeURIComponent(matched[1]));
      } else {
        showHome();
      }
    });

    // 视口变化后重新对齐卡片
    var resizeTimer = 0;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        dotIndex = -1;
        centerOnActive(false);
        updateDots();
      }, 200);
    });
  }

  /* ==================== 工具 ==================== */

  function shortDate(value) {
    var date = parseDate(value);
    if (!date) return '';
    return (date.getMonth() + 1) + '月' + date.getDate() + '日';
  }

  function detailWhenText(trip) {
    var parts = [];
    var depart = parseDate(trip.depart);
    var back = parseDate(trip.returnAt);

    if (depart) parts.push(fullDate(depart) + ' 出发');
    if (back) parts.push('返程 ' + fullDate(back));
    if (trip.transport) parts.push(trip.transport);
    return parts.join(' · ');
  }

  function fullDate(date) {
    var now = new Date();
    var year = date.getFullYear() === now.getFullYear() ? '' : date.getFullYear() + '年';
    return year + (date.getMonth() + 1) + '月' + date.getDate() + '日 ' +
      pad(date.getHours()) + ':' + pad(date.getMinutes());
  }

  function parseDate(value) {
    if (!value) return null;
    var date = new Date(value);
    return isNaN(date.getTime()) ? null : date;
  }

  function pad(number) {
    return String(number).padStart(2, '0');
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[char];
    });
  }
})();
