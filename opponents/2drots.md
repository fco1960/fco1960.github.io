---
layout: single
title: "2DROTS — история противостояния"
permalink: /opponents/2drots/
opponent_id: "2DROTS"
sidebar: false
---

<link href="https://fonts.googleapis.com/css2?family=Russo+One&display=swap" rel="stylesheet">

<style>
  .page__title { display: none; }
  .ob-wrap { max-width: 900px; margin: 0 auto; padding: 20px 16px 60px; font-family: system-ui, sans-serif; }
  .ob-title { font-family: 'Russo One', Impact, sans-serif; font-size: 1.4em; letter-spacing: 3px; text-transform: uppercase; color: #333; text-align: center; margin-bottom: 24px; }
  .ob-summary { display: grid; grid-template-columns: repeat(auto-fill, minmax(110px, 1fr)); gap: 10px; margin-bottom: 24px; }
  .ob-sum { background: linear-gradient(160deg, #2e7d32, #1b5e20); color: #fff; border-radius: 8px; padding: 14px 10px; text-align: center; }
  .ob-sum .n { font-family: 'Russo One', Impact, sans-serif; font-size: 1.7em; }
  .ob-sum .l { font-size: 0.72em; text-transform: uppercase; letter-spacing: 1px; opacity: 0.85; margin-top: 3px; }
  .ob-row { display: flex; align-items: center; gap: 12px; padding: 10px 4px; border-top: 1px solid #e3efe3; text-decoration: none; color: #333; font-size: 0.9em; }
  .ob-row:hover { background: #f4fbf4; }
  .ob-row .d { width: 82px; color: #777; flex-shrink: 0; font-variant-numeric: tabular-nums; }
  .ob-row .t { flex: 1; color: #888; font-size: 0.85em; }
  .ob-row .sc { font-family: 'Russo One', Impact, sans-serif; flex-shrink: 0; }
  .ob-res { width: 26px; height: 26px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.85em; color: #fff; flex-shrink: 0; }
  .ob-res.w { background: #1b5e20; } .ob-res.d { background: #8a8a8a; } .ob-res.l { background: #c62828; }
</style>

<div class="ob-wrap">
  <div class="ob-title">{{ page.opponent_id }}</div>
  <div class="ob-summary" id="ob-summary"></div>
  <div id="ob-list"></div>
</div>

<script>
(function () {
  var OPP = {{ page.opponent_id | jsonify }};
  var ALL = [];
  function res(m) { if (m.gf === m.ga) return ['d', 'Н']; if (m.home ? m.gf > m.ga : m.gf < m.ga) return ['w', 'В']; return ['l', 'П']; }

  function ptsFor(m) {
    var y = +m.date.slice(0, 4);
    if (res(m)[1] === 'В') return y < 1995 ? 2 : 3;
    if (res(m)[1] === 'Н') return 1;
    return 0;
  }

  fetch('/data/matches.json').then(function (r) { return r.json(); }).then(function (data) {
    ALL = (data || []).filter(function (m) { return m.status === 'played' && m.opponent === OPP; })
      .sort(function (a, b) { return b.date.localeCompare(a.date); });

    var w = 0, d = 0, l = 0, gf = 0, ga = 0, pts = 0;
    ALL.forEach(function (m) {
      var r = res(m)[1];
      if (r === 'В') w++; else if (r === 'Н') d++; else l++;
      gf += m.gf; ga += m.ga; pts += ptsFor(m);
    });

    document.getElementById('ob-summary').innerHTML = [
      [ALL.length, 'матчей'], [w, 'побед'], [d, 'ничьих'], [l, 'поражений'],
      [gf + ' : ' + ga, 'мячи'], [pts, 'очков']
    ].map(function (t) {
      return '<div class="ob-sum"><div class="n">' + t[0] + '</div><div class="l">' + t[1] + '</div></div>';
    }).join('');

    document.getElementById('ob-list').innerHTML = ALL.map(function (m) {
      var r = res(m);
      return '<a class="ob-row" href="' + m.url + '">' +
        '<span class="d">' + m.date.slice(8, 10) + '.' + m.date.slice(5, 7) + '.' + m.date.slice(0, 4) + '</span>' +
        '<span class="t">' + (m.tournament || '') + (m.stage ? ' · ' + m.stage : '') + (m.home ? ' · дома' : ' · в гостях') + '</span>' +
        '<span class="sc">' + m.gf + ' : ' + m.ga + '</span>' +
        '<span class="ob-res ' + r[0] + '">' + r[1] + '</span></a>';
    }).join('') || '<div class="ob-res-empty" style="color:#888;">Матчей с этим соперником пока нет.</div>';
  });
})();
</script>
