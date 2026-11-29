/* Новые блоки переходника: знак по-индийски, настоящие ответы, главы по нажатию, выбор темы в финале. Без сети. */
(function () {
  var BOT = 'https://t.me/AstroLunaai_bot?start=';
  function label() {
    var s = '';
    try { s = new URLSearchParams(location.search).get('start') || ''; } catch (e) {}
    return /^[A-Za-z0-9_-]{1,64}$/.test(s) ? s : 'lp_v2';
  }

  /* 1. Проверь свой знак: привычный (по календарю) и индийский (по звёздам, Лахири) */
  var SIGNS = ['Овен', 'Телец', 'Близнецы', 'Рак', 'Лев', 'Дева', 'Весы', 'Скорпион', 'Стрелец', 'Козерог', 'Водолей', 'Рыбы'];
  var IN = ['в Овне', 'в Тельце', 'в Близнецах', 'в Раке', 'во Льве', 'в Деве', 'в Весах', 'в Скорпионе', 'в Стрельце', 'в Козероге', 'в Водолее', 'в Рыбах'];
  var TROP = [[3, 21], [4, 20], [5, 21], [6, 21], [7, 23], [8, 23], [9, 23], [10, 23], [11, 22], [12, 22], [1, 20], [2, 19]];
  var SID = [[4, 14], [5, 15], [6, 15], [7, 16], [8, 17], [9, 17], [10, 17], [11, 16], [12, 16], [1, 14], [2, 13], [3, 14]];
  var MDAYS = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  var MONTHS = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  function doy(m, d) { var n = 0; for (var i = 0; i < m - 1; i++) n += MDAYS[i]; return n + d; }
  function signOf(starts, m, d) {
    var x = doy(m, d), best = -1, bestS = -1, maxI = 0, maxS = -1;
    for (var i = 0; i < 12; i++) {
      var s = doy(starts[i][0], starts[i][1]);
      if (s > maxS) { maxS = s; maxI = i; }
      if (s <= x && s > bestS) { bestS = s; best = i; }
    }
    return best < 0 ? maxI : best;
  }
  function nearEdge(starts, m, d) {
    var x = doy(m, d);
    for (var i = 0; i < 12; i++) {
      var s = doy(starts[i][0], starts[i][1]), diff = Math.abs(x - s);
      if (diff <= 1 || diff >= 365) return true;
    }
    return false;
  }
  var day = document.getElementById('sign-day'), mon = document.getElementById('sign-month'), out = document.getElementById('sign-out');
  if (day && mon && out) {
    for (var dd = 1; dd <= 31; dd++) day.add(new Option(String(dd), String(dd)));
    for (var mm = 1; mm <= 12; mm++) mon.add(new Option(MONTHS[mm - 1], String(mm)));
    var calc = function () {
      var d = +day.value, m = +mon.value;
      if (!d || !m) { out.hidden = true; return; }
      if (d > MDAYS[m - 1]) { d = MDAYS[m - 1]; day.value = String(d); }
      var t = signOf(TROP, m, d), s = signOf(SID, m, d);
      // на границе знаков (±1 день) честно показываем оба: какой из двух, решит полная дата
      var pair = function (starts) {
        if (!nearEdge(starts, m, d)) return null;
        var x = doy(m, d), a = signOf(starts, m, d), prev = (a + 11) % 12, next = (a + 1) % 12;
        var sa = doy(starts[a][0], starts[a][1]);
        return x - sa <= 1 && x - sa >= 0 ? [prev, a] : [a, next];
      };
      var pt = pair(TROP), ps = pair(SID);
      document.getElementById('sign-old').textContent = pt ? SIGNS[pt[0]] + ' или ' + SIGNS[pt[1]] : SIGNS[t];
      document.getElementById('sign-new').textContent = ps ? SIGNS[ps[0]] + ' или ' + SIGNS[ps[1]] : SIGNS[s];
      document.getElementById('sign-old').classList.toggle('two', !!pt);
      document.getElementById('sign-new').classList.toggle('two', !!ps);
      var line1 = document.getElementById('sign-line1');
      if (pt || ps) line1.textContent = 'В этот день Солнце переходит в соседний знак. Какой из двух твой, покажет карта по полной дате рождения.';
      else if (t === s) line1.textContent = 'Твоё Солнце ' + IN[s] + ' и по привычному гороскопу, и в индийской астрологии.';
      else line1.textContent = 'По привычному гороскопу ты ' + SIGNS[t] + '. А в индийской астрологии твоё Солнце ' + IN[s] + '.';
      out.hidden = false;
    };
    day.addEventListener('change', calc); mon.addEventListener('change', calc);
  }

  /* 2. Так отвечает Луна: настоящие ответы бота со стенда, люди вымышленные */
  var ANS = [
    { tab: 'Про себя', q: 'Какая я на самом деле?', a: [
      '🏠 Аня, ты похожа на тёплый дом с крепкой дверью. Внутри много нежности, замыслов и живого огня, но вход получают только те, кто умеет обращаться бережно.',
      '💪 <b>Твоя сила</b>',
      '🌙 Луна у тебя в знаке своей силы. Ты тонко чувствуешь настроение комнаты и быстро понимаешь, кому сейчас тяжело. При этом умеешь создавать вокруг себя уют, где люди расслабляются и начинают говорить честнее.'] },
    { tab: 'Про полгода', q: 'Что меня ждёт в ближайшие полгода?', a: [
      '💞 Аня, ближайшие полгода похожи на ремонт дома, где сначала освобождают комнаты, потом укрепляют стены и только после этого выбирают новую мебель. У тебя будет много движения вокруг работы, денег и отношений.',
      '💪 <b>Твоя сила в деле</b>',
      '☀️ Солнце у тебя в знаке своей силы. Ты умеешь брать ответственность, когда остальные ещё обсуждают, кто должен начать.'] },
    { tab: 'Про деньги', q: 'Почему с деньгами у меня то густо, то пусто?', a: [
      '💰 Никита, у тебя деньги похожи на воду в доме с сильным напором. Они быстро приходят, когда ты включаешься, и так же быстро уходят через усталость, помощь другим или внезапные траты.',
      '💪 <b>Твоя сила в деле</b>',
      '💰 Юпитер у тебя силён по направлению и стоит рядом с Меркурием. Ты умеешь видеть связь между фактами и быстро понимать, где есть выгода.'] },
    { tab: 'Про любовь', q: 'Почему в любви у меня не складывается?', a: [
      '💫 Никита, у тебя любовь часто начинается с сильного интереса, потом внутри включается проверка на прочность. Ты смотришь на человека внимательнее, чем показываешь, и успеваешь найти причину отступить ещё до настоящего сближения.',
      '💪 <b>Какой ты в любви</b>',
      '🌙 Луна у тебя сильная по положению. Ты умеешь чувствовать глубоко и быстро замечаешь перемену в голосе, паузу в сообщении, взгляд, который стал холоднее.'] }
  ];
  var tabs = document.getElementById('ans-tabs'), q = document.getElementById('ans-q'), a = document.getElementById('ans-a');
  if (tabs && q && a) {
    var show = function (i) {
      Array.prototype.forEach.call(tabs.children, function (b, j) { b.setAttribute('aria-selected', String(i === j)); });
      q.textContent = ANS[i].q;
      a.innerHTML = ANS[i].a.map(function (p) { return '<p>' + p + '</p>'; }).join('');
    };
    ANS.forEach(function (x, i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'tab'; b.setAttribute('role', 'tab'); b.textContent = x.tab;
      b.addEventListener('click', function () { show(i); }); tabs.appendChild(b);
    });
    var lab = label().toLowerCase();
    show(lab.indexOf('sovmest') > -1 || lab.indexOf('rel_') === 0 ? 3 : 0);
  }

  /* 3. Главы по нажатию */
  var DESC = ['Портрет в трёх коротких абзацах.', 'В чём твоя сила и чего она тебе стоит.', 'Что тебя ранит и что быстрее всего возвращает покой.',
    'Кого ты выбираешь и где пара спотыкается.', 'В чём твой талант и куда утекают деньги.', 'Куда тянет жизнь и что пора отпустить.',
    'Чьё время идёт у тебя сейчас и до какого года.', 'Сильные стороны, главный риск и что тебя поддержит.'];
  var lis = document.querySelectorAll('.chapters li'), desc = document.getElementById('chap-desc');
  if (lis.length && desc) {
    var pick = function (i) {
      Array.prototype.forEach.call(lis, function (li, j) { li.classList.toggle('on', i === j); li.setAttribute('aria-pressed', String(i === j)); });
      desc.innerHTML = '<b>' + lis[i].textContent.replace(/^\S+\s/, '') + '.</b> ' + DESC[i];
    };
    Array.prototype.forEach.call(lis, function (li, i) {
      li.setAttribute('role', 'button'); li.tabIndex = 0;
      li.addEventListener('click', function () { pick(i); });
      li.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(i); } });
    });
    pick(0);
  }

  /* 4. Финал: тема уходит в Telegram приставкой к метке (бот начинает с неё, TOPIC_MIRROR) */
  var base = label().replace(/^(rel|money|path|mood)_/, '');
  Array.prototype.forEach.call(document.querySelectorAll('a.topic[data-topic]'), function (t) {
    var s = (t.dataset.topic + '_' + base).slice(0, 64);
    t.href = BOT + encodeURIComponent(s);
  });
})();
