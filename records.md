---
layout: single
title: "Рекорды"
permalink: /records/
---

<link href="https://fonts.googleapis.com/css2?family=Russo+One&display=swap" rel="stylesheet">

<style>
  .page__title { display: none; }
  html, body { overflow-x: hidden; }

  .rec-wrap { max-width: 1100px; margin: 0 auto; padding: 20px 16px 60px; font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; }
  .rec-section { margin-bottom: 40px; }
  .rec-title { font-family: 'Russo One', 'Anton', Impact, sans-serif; font-size: 1.2em; letter-spacing: 3px; text-transform: uppercase; color: #333; margin: 0 0 16px; }
  .rec-title::after { content: ""; display: block; width: 44px; height: 3px; background: #1b5e20; margin-top: 8px; border-radius: 2px; }
  .rec-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px; }
  .rec-card { background: #fafcfa; border: 1px solid #d8e8d8; border-radius: 10px; padding: 16px 14px; }
  .rec-card-label { font-size: 0.72em; text-transform: uppercase; letter-spacing: 1px; color: #666; margin-bottom: 6px; }
  .rec-card-value { font-size: 1.5em; font-weight: 700; color: #1b5e20; line-height: 1.1; }
  .rec-card-note { font-size: 0.78em; color: #555; margin-top: 6px; line-height: 1.3; }
  .rec-table { width: 100%; border-collapse: collapse; background: #fff; border: 1px solid #d8e8d8; border-radius: 10px; overflow: hidden; font-size: 0.9em; }
  .rec-table th, .rec-table td { padding: 10px 12px; text-align: left; border-top: 1px solid #e3efe3; }
  .rec-table th { background: #e8f5e9; font-size: 0.75em; text-transform: uppercase; letter-spacing: 1px; color: #555; border-top: none; }
  .rec-table tr:first-child td { border-top: none; }
  .rec-empty { color: #777; font-size: 0.9em; }
</style>

<div class="rec-wrap">

  <div class="rec-section">
    <h2 class="rec-title">Серии (все турниры)</h2>
    <div class="rec-grid" id="rec-streaks-all"></div>
  </div>

  <div class="rec-section">
    <h2 class="rec-title">Серии в чемпионате</h2>
    <div class="rec-grid" id="rec-streaks-league"></div>
  </div>

  <div class="rec-section">
    <h2 class="rec-title">Серии в Кубке</h2>
    <div class="rec-grid" id="rec-streaks-cup"></div>
  </div>

  <div class="rec-section">
    <h2 class="rec-title">Крупнейшие победы и поражения</h2>
    <div class="rec-grid" id="rec-big"></div>
  </div>

  <div class="rec-section">
    <h2 class="rec-title">Бомбардиры</h2>
    <div id="rec-scorers"></div>
  </div>

  <div class="rec-section">
    <h2 class="rec-title">Ассистенты</h2>
    <div id="rec-assists"></div>
  </div>

  <div class="rec-section">
    <h2 class="rec-title">Лучшие игроки матчей (по голосованиям)</h2>
    <div id="rec-awards"></div>
  </div>

</div>

<script>
  (function () {
    fetch('/data/matches.json')
      .then(function (r) { return r.json(); })
      .then(function (matches) {
        if (!Array.isArray(matches) || matches.length === 0) return;

        var played = matches.filter(function (m) {
          return m.status !== 'canceled' && m.status !== 'technical';
        }).sort(function (a, b) {
          return (a.date || '').localeCompare(b.date || '');
        });

        function streak(list, pred) {
          var best = 0, cur = 0, bestStart = null, bestEnd = null, curStart = null;
          list.forEach(function (m) {
            if (pred(m)) {
              if (cur === 0) curStart = m;
              cur++;
              if (cur > best) { best = cur; bestStart = curStart; bestEnd = m; }
            } else { cur = 0; curStart = null; }
          });
          return { length: best, start: bestStart, end: bestEnd };
        }

        function fmtStreak(s, label) {
          var note = s.start && s.end ? (s.start.date + ' — ' + s.end.date) : '—';
          return '<div class="rec-card"><div class="rec-card-label">' + label + '</div>' +
            '<div class="rec-card-value">' + (s.length || '—') + '</div>' +
            '<div class="rec-card-note">' + note + '</div></div>';
        }

        function renderStreaks(targetId, list) {
          var win = streak(list, function (m) { return m.goals_for > m.goals_against; });
          var unbeaten = streak(list, function (m) { return m.goals_for >= m.goals_against; });
          var noWin = streak(list, function (m) { return m.goals_for <= m.goals_against; });
          var noGoal = streak(list, function (m) { return m.goals_for === 0; });
          var scoring = streak(list, function (m) { return m.goals_for > 0; });
          document.getElementById(targetId).innerHTML =
            fmtStreak(win, 'Серия побед') +
            fmtStreak(unbeaten, 'Серия без поражений') +
            fmtStreak(noWin, 'Серия без побед') +
            fmtStreak(noGoal, 'Серия без голов') +
            fmtStreak(scoring, 'Голевая серия');
        }

        renderStreaks('rec-streaks-all', played);
        renderStreaks('rec-streaks-league', played.filter(function (m) { return m.tournament_level === 'league'; }));
        renderStreaks('rec-streaks-cup', played.filter(function (m) { return m.tournament_level === 'cup'; }));

        // --- крупные ---
        function topBy(list, fn, n) {
          return list.slice().sort(function (a, b) { return fn(b) - fn(a); }).slice(0, n);
        }
        var bigWins = topBy(played.filter(function (m) { return m.goals_for > m.goals_against; }),
          function (m) { return m.goals_for - m.goals_against; }, 3);
        var bigLosses = topBy(played.filter(function (m) { return m.goals_for < m.goals_against; }),
          function (m) { return m.goals_against - m.goals_for; }, 3);

        function fmtBig(arr, label) {
          return arr.map(function (m) {
            return '<div class="rec-card"><div class="rec-card-label">' + label + '</div>' +
              '<div class="rec-card-value">' + m.goals_for + ' : ' + m.goals_against + '</div>' +
              '<div class="rec-card-note">' + (m.date || '') + ' · ' + (m.opponent_id || '') + '</div></div>';
          }).join('');
        }
        document.getElementById('rec-big').innerHTML =
          fmtBig(bigWins, 'Крупная победа') + fmtBig(bigLosses, 'Крупное поражение');

        // --- бомбардиры/ассистенты/награды ---
        var scorers = {}, assists = {}, awards = {};
        played.forEach(function (m) {
          if (Array.isArray(m.events)) {
            m.events.forEach(function (e) {
              if (e.type === 'goal' && e.team !== 'opponent' && e.player) {
                scorers[e.player] = (scorers[e.player] || 0) + 1;
              }
              if (e.type === 'goal' && e.assist) {
                assists[e.assist] = (assists[e.assist] || 0) + 1;
              }
            });
          }
          if (m.best_player) {
            awards[m.best_player] = (awards[m.best_player] || 0) + 1;
          }
        });

        function fmtMap(map, label) {
          var entries = Object.keys(map).map(function (k) { return { k: k, v: map[k] }; })
            .sort(function (a, b) { return b.v - a.v; });
          if (entries.length === 0) return '<p class="rec-empty">Пока нет данных.</p>';
          return '<table class="rec-table"><thead><tr><th>#</th><th>' + label + '</th><th>Значение</th></tr></thead><tbody>' +
            entries.map(function (e, i) {
              return '<tr><td>' + (i + 1) + '</td><td>' + e.k + '</td><td>' + e.v + '</td></tr>';
            }).join('') +
            '</tbody></table>';
        }
        document.getElementById('rec-scorers').innerHTML = fmtMap(scorers, 'Игрок');
        document.getElementById('rec-assists').innerHTML = fmtMap(assists, 'Игрок');
        document.getElementById('rec-awards').innerHTML = fmtMap(awards, 'Игрок');
      })
      .catch(function () {});
  })();
</script>
