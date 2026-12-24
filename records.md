---
layout: single
title: "Рекорды"
permalink: /records/
---

<link href="https://fonts.googleapis.com/css2?family=Russo+One&display=swap" rel="stylesheet">

<style>
  .page__title { display: none; }
  .rc-wrap { max-width: 900px; margin: 0 auto; padding: 20px 16px 60px; font-family: system-ui, sans-serif; }
  .rc-title { font-family: 'Russo One', Impact, sans-serif; font-size: 1.5em; letter-spacing: 4px; text-transform: uppercase; color: #333; text-align: center; margin-bottom: 24px; }
  .rc-filters { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 24px; }
  .rc-filters select { flex: 1 1 150px; padding: 10px 14px; border: 1px solid #c8e6c9; border-radius: 999px; background: #fff; font-size: 0.9em; outline: none; }
  .rc-filters select:focus { border-color: #1b5e20; }
  .rc-summary { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 10px; margin-bottom: 8px; }
  .rc-sum { background: linear-gradient(160deg, #2e7d32 0%, #1b5e20 100%); color: #fff; border-radius: 8px; padding: 14px 10px; text-align: center; box-shadow: 0 2px 6px rgba(27,94,32,0.18); }
  .rc-sum .n { font-family: 'Russo One', Impact, sans-serif; font-size: 1.7em; line-height: 1.1; }
  .rc-sum .l { font-size: 0.72em; text-transform: uppercase; letter-spacing: 1px; opacity: 0.85; margin-top: 3px; }
  .rc-sec { font-family: 'Russo One', Impact, sans-serif; letter-spacing: 2px; text-transform: uppercase; font-size: 1.05em; color: #1b5e20; margin: 30px 0 10px; border-bottom: 2px solid #c8e6c9; padding-bottom: 6px; }
  .rc-streak { display: flex; align-items: baseline; gap: 14px; padding: 10px 4px; border-top: 1px solid #e3efe3; }
  .rc-streak:first-child { border-top: none; }
  .rc-streak .lb { flex: 1; font-size: 0.92em; color: #333; }
  .rc-streak .val { font-family: 'Russo One', Impact, sans-serif; color: #1b5e20; font-size: 1.1em; white-space: nowrap; }
  .rc-streak .per { font-size: 0.78em; color: #888; white-space: nowrap; }
  .rc-row { display: flex; gap: 12px; align-items: center; padding: 9px 4px; border-top: 1px solid #e3efe3; font-size: 0.9em; text-decoration: none; color: #333; }
  .rc-row:first-child { border-top: none; }
  .rc-row:hover { background: #f4fbf4; }
  .rc-row .d { width: 82px; color: #777; font-variant-numeric: tabular-nums; flex-shrink: 0; }
  .rc-row .o { flex: 1; font-weight: 600; color: #1b5e20; min-width: 0; }
  .rc-row .t { font-size: 0.82em; color: #888; font-weight: 400; }
  .rc-row .sc { font-family: 'Russo One', Impact, sans-serif; color: #222; flex-shrink: 0; }
  .rc-row .b { width: 78px; text-align: right; font-weight: 700; color: #1b5e20; font-variant-numeric: tabular-nums; flex-shrink: 0; }
  .rc-empty { color: #888; padding: 10px 0; font-size: 0.9em; }
</style>

<div class="rc-wrap">
  <div class="rc-title">Рекорды и серии</div>

  <div class="rc-filters">
    <select id="f-side">
      <option value="all">Все матчи</option>
      <option value="home">Только дома</option>
      <option value="away">Только в гостях</option>
    </select>
    <select id="f-period">
      <option value="all">Все периоды</option>
      <option value="ussr">СССР (1960–1991)</option>
      <option value="russia">Россия (с 1992, включая новейшую)</option>
    </select>
    <select id="f-season"><option value="all">Все сезоны</option></select>
    <select id="f-modern">
      <option value="all">Все годы</option>
      <option value="on">Только новейшая история (с 2024)</option>
    </select>
    <select id="f-century">
      <option value="all">Все века</option>
      <option value="20">XX век</option>
      <option value="21">XXI век</option>
    </select>
    <select id="f-tournament"><option value="all">Все турниры</option></select>
    <select id="f-level">
      <option value="all">Все уровни</option>
      <option value="pro">Профессиональные</option>
      <option value="amateur">Любительские</option>
    </select>
  </div>

  <div class="rc-summary" id="rc-summary"></div>

  <div class="rc-sec">Серии</div>
  <div id="rc-streaks"></div>

  <div class="rc-sec">Крупнейшие победы</div>
  <div id="rc-wins"></div>

  <div class="rc-sec">Крупнейшие поражения</div>
  <div id="rc-losses"></div>

  <div class="rc-sec">Больше всего забитых за матч</div>
  <div id="rc-gf"></div>

  <div class="rc-sec">Больше всего пропущенных за матч</div>
  <div id="rc-ga"></div>

  <div class="rc-sec">Самые результативные матчи</div>
  <div id="rc-scoring"></div>

  <div class="rc-sec">Рекорды посещаемости</div>
  <div id="rc-attendance"></div>

  <div class="rc-sec">Топ по рейтингу матча</div>
  <div id="rc-rating"></div>
</div>

<script>
(function () {
  var ALL = [];

  function res(m) {
    if (m.gf === m.ga) return 'Н';
    return m.gf > m.ga ? 'В' : 'П';
  }

  function ds(m) { return m.date.slice(8, 10) + '.' + m.date.slice(5, 7) + '.' + m.date.slice(0, 4); }
  function pl(n, f) {
    var n1 = n % 10, n100 = n % 100;
    if (n100 > 10 && n100 < 20) return f[2];
    if (n1 === 1) return f[0];
    if (n1 > 1 && n1 < 5) return f[1];
    return f[2];
  }

  fetch('/data/matches.json').then(function (r) { return r.json(); }).then(function (data) {
    ALL = (data || []).filter(function (m) { return m.status === 'played'; });
    ALL.forEach(function (m) {
      var y = +m.date.slice(0, 4);
      m._period = y < 1992 ? 'ussr' : 'russia';
      m._modern = y >= 2024;
      m._cent = y < 2000 ? '20' : '21';
    });

    var seen = {};
    ALL.forEach(function (m) { if (m.tournament) seen[m.tournament] = 1; });
    var sel = document.getElementById('f-tournament');
    Object.keys(seen).sort().forEach(function (t) {
      var o = document.createElement('option');
      o.value = t; o.textContent = t;
      sel.appendChild(o);
    });

    var seasons = {};
    ALL.forEach(function (m) { if (m.season) seasons[m.season] = 1; });
    var selS = document.getElementById('f-season');
    Object.keys(seasons).sort().reverse().forEach(function (s) {
      var o = document.createElement('option');
      o.value = s; o.textContent = 'Сезон ' + s;
      selS.appendChild(o);
    });

    ['f-side', 'f-period', 'f-season', 'f-modern', 'f-century', 'f-tournament', 'f-level'].forEach(function (id) {
      document.getElementById(id).addEventListener('change', render);
    });
    render();
  });

  function current() {
    var side = document.getElementById('f-side').value;
    var period = document.getElementById('f-period').value;
    var season = document.getElementById('f-season').value;
    var modern = document.getElementById('f-modern').value;
    var cent = document.getElementById('f-century').value;
    var tour = document.getElementById('f-tournament').value;
    var level = document.getElementById('f-level').value;
    return ALL.filter(function (m) {
      if (side === 'home' && !m.home) return false;
      if (side === 'away' && m.home) return false;
      if (period !== 'all' && m._period !== period) return false;
      if (season !== 'all' && String(m.season) !== season) return false;
      if (modern === 'on' && !m._modern) return false;
      if (cent !== 'all' && m._cent !== cent) return false;
      if (tour !== 'all' && m.tournament !== tour) return false;
      if (level !== 'all' && m.level !== level) return false;
      return true;
    }).sort(function (a, b) { return a.date.localeCompare(b.date); });
  }

  function summary(list) {
    var s = { w: 0, d: 0, l: 0, gf: 0, ga: 0, att: 0, attN: 0 };
    list.forEach(function (m) {
      var r = res(m);
      if (r === 'В') s.w++; else if (r === 'Н') s.d++; else s.l++;
      s.gf += m.gf; s.ga += m.ga;
      if (m.attendance) { s.att += m.attendance; s.attN++; }
    });
    var avg = s.attN ? Math.round(s.att / s.attN) : '—';
    var tiles = [
      [list.length, 'матчей'], [s.w, 'побед'], [s.d, 'ничьих'], [s.l, 'поражений'],
      [s.gf, 'забито'], [s.ga, 'пропущено'], [avg, 'ср. зрителей']
    ];
    document.getElementById('rc-summary').innerHTML = tiles.map(function (t) {
      return '<div class="rc-sum"><div class="n">' + t[0] + '</div><div class="l">' + t[1] + '</div></div>';
    }).join('');
  }

  function streaks(list) {
    var types = [
      ['Победная серия', function (m) { return res(m) === 'В'; }],
      ['Без поражений', function (m) { return res(m) !== 'П'; }],
      ['Серия поражений', function (m) { return res(m) === 'П'; }],
      ['Без побед', function (m) { return res(m) !== 'В'; }],
      ['Матчей с голами подряд', function (m) { return m.gf > 0; }],
      ['Без забитых голов', function (m) { return m.gf === 0; }],
      ['Матчей на ноль подряд', function (m) { return m.ga === 0; }],
      ['С пропущенными голами', function (m) { return m.ga > 0; }],
      ['Серия ничьих', function (m) { return res(m) === 'Н'; }],
      ['Без ничьих', function (m) { return res(m) !== 'Н'; }]
    ];
    var out = '';
    types.forEach(function (t) {
      var best = null, cur = null;
      list.forEach(function (m) {
        if (t[1](m)) {
          if (!cur) cur = { n: 0, from: m, to: m };
          cur.n++; cur.to = m;
        } else {
          if (cur && (!best || cur.n > best.n)) best = cur;
          cur = null;
        }
      });
      if (cur && (!best || cur.n > best.n)) best = cur;
      if (best) {
        var per = best.n === 1 ? ds(best.from) : ds(best.from) + ' — ' + ds(best.to);
        out += '<div class="rc-streak"><span class="lb">' + t[0] + '</span><span class="per">' + per + '</span><span class="val">' + best.n + ' ' + pl(best.n, ['матч', 'матча', 'матчей']) + '</span></div>';
      }
    });
    document.getElementById('rc-streaks').innerHTML = out || '<div class="rc-empty">Матчей в этом фильтре пока нет.</div>';
  }

  function topList(elId, list, valueFn, suffix) {
    var sorted = list.slice().sort(function (a, b) { return valueFn(b) - valueFn(a); }).slice(0, 5);
    var el = document.getElementById(elId);
    if (!sorted.length || valueFn(sorted[0]) <= 0) { el.innerHTML = '<div class="rc-empty">Пока нет данных.</div>'; return; }
    el.innerHTML = sorted.map(function (m) {
      var v = valueFn(m);
      if (v <= 0) return '';
      return '<a class="rc-row" href="' + m.url + '">' +
        '<span class="d">' + ds(m) + '</span>' +
        '<span class="o">' + m.opponent + '<br><span class="t">' + (m.tournament || '') + '</span></span>' +
        '<span class="sc">' + m.gf + ' : ' + m.ga + '</span>' +
        '<span class="b">' + v + (suffix ? ' ' + suffix : '') + '</span></a>';
    }).join('') || '<div class="rc-empty">Пока нет данных.</div>';
  }

  function render() {
    var list = current();
    summary(list);
    streaks(list);
    topList('rc-wins', list.filter(function (m) { return m.gf > m.ga; }), function (m) { return m.gf - m.ga; });
    topList('rc-losses', list.filter(function (m) { return m.ga > m.gf; }), function (m) { return m.ga - m.gf; });
    topList('rc-gf', list, function (m) { return m.gf; });
    topList('rc-ga', list, function (m) { return m.ga; });
    topList('rc-scoring', list, function (m) { return m.gf + m.ga; });
    topList('rc-attendance', list.filter(function (m) { return m.attendance; }), function (m) { return m.attendance; }, 'зрит.');
    topList('rc-rating', list.filter(function (m) { return m.rating; }), function (m) { return m.rating; }, 'рейтинг');
  }
})();
</script>
