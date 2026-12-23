---
layout: single
title: "История и статистика"
permalink: /stats/
sidebar: false
---

<link href="https://fonts.googleapis.com/css2?family=Russo+One&display=swap" rel="stylesheet">

<style>
  .page__title { display: none; }
  .st-wrap { max-width: 900px; margin: 0 auto; padding: 20px 16px 60px; font-family: system-ui, sans-serif; }
  .st-title { font-family: 'Russo One', Impact, sans-serif; font-size: 1.5em; letter-spacing: 4px; text-transform: uppercase; color: #333; text-align: center; margin-bottom: 24px; }
  .st-filters { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 24px; }
  .st-filters select { flex: 1 1 160px; padding: 10px 14px; border: 1px solid #c8e6c9; border-radius: 999px; background: #fff; font-size: 0.9em; outline: none; }
  .st-summary { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 10px; margin-bottom: 8px; }
  .st-sum { background: linear-gradient(160deg, #2e7d32, #1b5e20); color: #fff; border-radius: 8px; padding: 14px 10px; text-align: center; }
  .st-sum .n { font-family: 'Russo One', Impact, sans-serif; font-size: 1.7em; line-height: 1.1; }
  .st-sum .l { font-size: 0.72em; text-transform: uppercase; letter-spacing: 1px; opacity: 0.85; margin-top: 3px; }
  .st-sec { font-family: 'Russo One', Impact, sans-serif; letter-spacing: 2px; text-transform: uppercase; font-size: 1.05em; color: #1b5e20; margin: 30px 0 10px; border-bottom: 2px solid #c8e6c9; padding-bottom: 6px; }
  .st-note { font-size: 0.8em; color: #777; margin-top: 6px; }
  .st-table { width: 100%; border-collapse: collapse; font-size: 0.9em; background: #fff; border: 1px solid #d8e8d8; border-radius: 10px; overflow: hidden; }
  .st-table th { text-align: left; padding: 10px 12px; font-size: 0.75em; text-transform: uppercase; letter-spacing: 1px; color: #555; background: #e8f5e9; }
  .st-table td { padding: 9px 12px; border-top: 1px solid #e3efe3; }
  .st-table td.n { font-variant-numeric: tabular-nums; font-weight: 700; color: #1b5e20; }
  .st-table a { color: #333; text-decoration: none; font-weight: 600; }
  .st-table a:hover { color: #1b5e20; }
  .st-empty { color: #888; padding: 10px 0; font-size: 0.9em; }
</style>

<div class="st-wrap">
  <div class="st-title">История и статистика</div>

  <div class="st-filters">
    <select id="f-period">
      <option value="all">Все периоды</option>
      <option value="ussr">СССР (1960–1991)</option>
      <option value="russia">Россия (с 1992, вкл. новейшую)</option>
      <option value="modern">Только новейшая (с 2024)</option>
    </select>
    <select id="f-season"><option value="all">Все сезоны</option></select>
    <select id="f-side">
      <option value="all">Все матчи</option>
      <option value="home">Только дома</option>
      <option value="away">Только в гостях</option>
    </select>
  </div>

  <div class="st-summary" id="st-summary"></div>
  <div class="st-note" id="st-pts-note"></div>

  <div class="st-sec">Бомбардиры и ассистенты</div>
  <div id="st-scorers"></div>

  <div class="st-sec">Лучший игрок матча (голосования в Telegram)</div>
  <div id="st-best"></div>
</div>

<script>
(function () {
  var PLAYERS = {};
  {% for p in site.data.players %}PLAYERS["{{ p.id }}"] = { name: "{{ p.name }}", url: "{{ p.url }}" };{% endfor %}

  var ALL = [];
  function res(m) { if (m.gf === m.ga) return ['d', 'Н']; if (m.gf > m.ga) return ['w', 'В']; return ['l', 'П']; }

  function ptsFor(m) {
    var y = +m.date.slice(0, 4);
    if (res(m) === 'В') return y < 1995 ? 2 : 3;
    if (res(m) === 'Н') return 1;
    return 0;
  }

  fetch('/data/matches.json').then(function (r) { return r.json(); }).then(function (data) {
    ALL = (data || []).filter(function (m) { return m.status === 'played'; });
    var seasons = {};
    ALL.forEach(function (m) { if (m.season) seasons[m.season] = 1; });
    var sel = document.getElementById('f-season');
    Object.keys(seasons).sort().reverse().forEach(function (s) {
      var o = document.createElement('option'); o.value = s; o.textContent = 'Сезон ' + s; sel.appendChild(o);
    });
    ['f-period', 'f-season', 'f-side'].forEach(function (id) {
      document.getElementById(id).addEventListener('change', render);
    });
    render();
  });

  function current() {
    var per = document.getElementById('f-period').value;
    var sea = document.getElementById('f-season').value;
    var side = document.getElementById('f-side').value;
    return ALL.filter(function (m) {
      var y = +m.date.slice(0, 4);
      if (per === 'ussr' && y >= 1992) return false;
      if (per === 'russia' && y < 1992) return false;
      if (per === 'modern' && y < 2024) return false;
      if (sea !== 'all' && String(m.season) !== sea) return false;
      if (side === 'home' && !m.home) return false;
      if (side === 'away' && m.home) return false;
      return true;
    }).sort(function (a, b) { return a.date.localeCompare(b.date); });
  }

  function render() {
    var list = current();
    var w = 0, d = 0, l = 0, gf = 0, ga = 0, pts = 0;
    var scorers = {}, bests = {};
    list.forEach(function (m) {
      var r = res(m);
      if (r === 'В') { w++; pts += ptsFor(m); } else if (r === 'Н') { d++; pts += 1; } else l++;
      gf += m.gf; ga += m.ga;
      if (m.best_player && PLAYERS[m.best_player]) bests[m.best_player] = (bests[m.best_player] || 0) + 1;
      (m.events || []).forEach(function (e) {
        if (e.type === 'goal' && e.team !== 'opponent' && PLAYERS[e.player]) {
          scorers[e.player] = scorers[e.player] || { g: 0, a: 0 };
          scorers[e.player].g++;
        }
        if (e.type === 'goal' && e.team !== 'opponent' && e.assist && PLAYERS[e.assist]) {
          scorers[e.assist] = scorers[e.assist] || { g: 0, a: 0 };
          scorers[e.assist].a++;
        }
      });
    });

    var mp = list.length;
    document.getElementById('st-summary').innerHTML = [
      [mp, 'матчей'], [w, 'побед'], [d, 'ничьих'], [l, 'поражений'],
      [gf, 'забито'], [ga, 'пропущено'], [pts, 'очков'],
      [mp ? (pts / mp).toFixed(2) : '—', 'очков за матч']
    ].map(function (t) {
      return '<div class="st-sum"><div class="n">' + t[0] + '</div><div class="l">' + t[1] + '</div></div>';
    }).join('');

    var has2 = list.some(function (m) { return +m.date.slice(0, 4) < 1995; });
    var note;
    if (mp === 0) note = 'Матчей в этом фильтре пока нет.';
    else if (has2) note = 'Очки: 2 за победу в матчах до 1995 года, 3 — с 1995-го, 1 за ничью.';
    else note = 'Очки: 3 за победу, 1 за ничью (действующая система).';
    document.getElementById('st-pts-note').textContent = note;

    var sc = Object.keys(scorers).map(function (id) {
      return { id: id, g: scorers[id].g, a: scorers[id].a, gp: scorers[id].g + scorers[id].a };
    }).sort(function (a, b) { return b.gp - a.gp || b.g - a.g; });

    document.getElementById('st-scorers').innerHTML = sc.length
      ? '<table class="st-table"><tr><th>#</th><th>Игрок</th><th>Голы</th><th>Ассисты</th><th>Г+П</th></tr>' +
        sc.slice(0, 15).map(function (s, i) {
          return '<tr><td>' + (i + 1) + '</td><td><a href="' + PLAYERS[s.id].url + '">' + PLAYERS[s.id].name + '</a></td>' +
            '<td class="n">' + s.g + '</td><td class="n">' + s.a + '</td><td class="n">' + s.gp + '</td></tr>';
        }).join('') + '</table>'
      : '<div class="st-empty">Голов в этом фильтре пока нет.</div>';

    var bp = Object.keys(bests).map(function (id) { return { id: id, n: bests[id] }; })
      .sort(function (a, b) { return b.n - a.n; });
    document.getElementById('st-best').innerHTML = bp.length
      ? '<table class="st-table"><tr><th>#</th><th>Игрок</th><th>Званий «Лучший игрок»</th></tr>' +
        bp.slice(0, 10).map(function (s, i) {
          return '<tr><td>' + (i + 1) + '</td><td><a href="' + PLAYERS[s.id].url + '">' + PLAYERS[s.id].name + '</a></td>' +
            '<td class="n">' + s.n + '</td></tr>';
        }).join('') + '</table>'
      : '<div class="st-empty">Пока никто не признавался лучшим игроком матча.</div>';
  }
})();
</script>
