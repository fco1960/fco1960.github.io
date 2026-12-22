---
layout: single
title: "Максим Фатеев"
permalink: /players/fateev/
birthdate: 2008-10-22
stats:
  matches: 30
  goals: 1
  assists: 3
  yellows: 3
stats_by_tournament:
  - name: "Вторая лига «Б»"
    matches: 29
    goals: 1
    assists: 3
    yellows: 3
  - name: "Кубок России"
    matches: 1
    goals: 0
    assists: 0
    yellows: 0
---

<link href="https://fonts.googleapis.com/css2?family=Russo+One&display=swap" rel="stylesheet">

<style>
  .page__title { display: none; }
  html, body { overflow-x: hidden; }

  .fco-nav {
    max-width: 900px;
    margin: 0 auto 18px;
    padding: 0 16px;
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  }

  .fco-nav a {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: #1b5e20;
    text-decoration: none;
    font-size: 0.9em;
    font-weight: 600;
    padding: 6px 12px;
    border-radius: 999px;
    border: 1px solid #c8e6c9;
    background: #f4fbf4;
    transition: background 0.2s, color 0.2s, border-color 0.2s;
  }

  .fco-nav a:hover {
    background: #1b5e20;
    color: #fff;
    border-color: #1b5e20;
  }

  .fco-hero {
    position: relative;
    width: 100vw;
    left: 50%;
    transform: translateX(-50%);
    box-sizing: border-box;
    margin-bottom: 40px;
    padding: 70px 8vw;
    min-height: 340px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    color: #fff;
    font-family: 'Russo One', 'Anton', 'Impact', sans-serif;
    background:
      radial-gradient(circle at 82% 25%, rgba(0,0,0,0.40) 0%, rgba(0,0,0,0) 28%),
      radial-gradient(circle at 60% 90%, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0) 22%),
      linear-gradient(100deg, #0f3d16 0%, #1b5e20 45%, #2e7d32 80%, #388e3c 100%);
  }

  .fco-top {
    display: flex;
    align-items: center;
    gap: 14px;
    position: relative;
    z-index: 2;
  }

  .fco-num {
    font-size: 5.2em;
    line-height: 0.72;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    transform: translateY(-0.02em);
  }

  .fco-name {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 0;
    text-align: left;
  }

  .fco-first {
    font-size: 1.4em;
    line-height: 0.95;
    text-transform: uppercase;
    letter-spacing: 2px;
    margin: 0;
    padding: 0;
  }

  .fco-last {
    font-size: 2.9em;
    line-height: 0.92;
    text-transform: uppercase;
    letter-spacing: 1px;
    margin: 0;
    padding: 0;
  }

  .fco-sub { font-family: sans-serif; font-size: 0.95em; opacity: 0.85; margin-top: 12px; position: relative; z-index: 2; }
  .fco-age { font-family: sans-serif; font-size: 0.95em; opacity: 0.85; margin-top: 4px; position: relative; z-index: 2; }

  .fco-stats {
    display: flex;
    flex-wrap: wrap;
    gap: 0;
    margin: 0 auto 20px;
    max-width: 900px;
    border-top: 1px solid #d8e8d8;
    border-bottom: 1px solid #d8e8d8;
  }

  .fco-stat {
    flex: 1 1 120px;
    padding: 18px 12px;
    text-align: center;
    border-right: 1px solid #d8e8d8;
  }

  .fco-stat:last-child { border-right: none; }

  .fco-stat-num {
    font-size: 2em;
    font-weight: 700;
    color: #1b5e20;
    line-height: 1.1;
  }

  .fco-stat-label {
    color: #666;
    font-size: 0.75em;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    margin-top: 4px;
  }

  .fco-averages {
    max-width: 900px;
    margin: 0 auto 28px;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 12px;
  }

  .fco-avg-item {
    background: #fafcfa;
    border: 1px solid #d8e8d8;
    border-radius: 10px;
    padding: 14px 10px;
    text-align: center;
  }

  .fco-avg-value {
    display: block;
    font-size: 1.5em;
    font-weight: 700;
    color: #1b5e20;
    line-height: 1.1;
  }

  .fco-avg-label {
    display: block;
    font-size: 0.72em;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: #666;
    margin-top: 4px;
  }

  .fco-tournaments {
    max-width: 900px;
    margin: 0 auto 28px;
    border: 1px solid #d8e8d8;
    border-radius: 10px;
    overflow: hidden;
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  }

  .fco-tournaments-header {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 1fr 1fr;
    background: #e8f5e9;
    padding: 10px 14px;
    font-size: 0.72em;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: #555;
    font-weight: 600;
  }

  .fco-tournaments-row {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 1fr 1fr;
    padding: 10px 14px;
    border-top: 1px solid #e3efe3;
    font-size: 0.9em;
    color: #333;
  }

  .fco-tournaments-row:first-of-type { border-top: none; }

  .fco-tournaments-name {
    font-weight: 600;
    color: #1b5e20;
  }

  .fco-info {
    max-width: 900px;
    margin: 0 auto;
    border: 1px solid #d8e8d8;
    background: #fafcfa;
    border-radius: 10px;
    padding: 22px 26px;
  }

  .fco-info-row {
    display: flex;
    gap: 40px;
    flex-wrap: wrap;
  }

  .fco-info-item {
    flex: 1 1 140px;
    padding-right: 20px;
    border-right: 1px solid #e3efe3;
  }

  .fco-info-item:last-child { border-right: none; padding-right: 0; }

  .fco-label {
    font-size: 0.7em;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: #777;
    margin-bottom: 4px;
  }

  .fco-value {
    font-size: 1.15em;
    font-weight: bold;
    color: #222;
  }

  .fco-status {
    margin-top: 18px;
    padding-top: 14px;
    border-top: 1px solid #e3efe3;
    font-size: 0.95em;
    color: #333;
  }

  .fco-links {
    max-width: 900px;
    margin: 24px auto 0;
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    justify-content: center;
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  }

  .fco-links a {
    padding: 8px 18px;
    border: 1px solid #c8e6c9;
    border-radius: 999px;
    color: #1b5e20;
    text-decoration: none;
    font-size: 0.88em;
    font-weight: 600;
    background: #fff;
    transition: background 0.2s, color 0.2s;
  }

  .fco-links a:hover {
    background: #1b5e20;
    color: #fff;
  }

  @media (max-width: 900px) {
    .fco-hero { padding: 55px 8vw; min-height: 300px; }
    .fco-num { font-size: 4.2em; }
    .fco-first { font-size: 1.2em; }
    .fco-last { font-size: 2.1em; }
  }

  @media (max-width: 600px) {
    .fco-hero { padding: 45px 8vw; min-height: 250px; }
    .fco-top { gap: 10px; }
    .fco-num { font-size: 3.6em; }
    .fco-stat { flex: 1 1 45%; border-right: none; border-bottom: 1px solid #d8e8d8; }
    .fco-info-item { border-right: none; flex: 1 1 100%; padding-right: 0; }
    .fco-tournaments-header,
    .fco-tournaments-row { grid-template-columns: 2fr 1fr 1fr 1fr 1fr; font-size: 0.75em; padding: 8px 8px; }
  }
</style>

{% assign s = page.stats %}

<div class="fco-nav">
  <a href="/team/">← Состав команды</a>
</div>

<div class="fco-hero">
  <div class="fco-top">
    <div class="fco-num">17</div>
    <div class="fco-name">
      <div class="fco-first">Максим</div>
      <div class="fco-last">Фатеев</div>
    </div>
  </div>
  <div class="fco-sub">Нападающий</div>
  <div class="fco-age" id="fco-age"></div>
</div>

<div class="fco-stats">
  <div class="fco-stat">
    <div class="fco-stat-num">{{ s.matches }}</div>
    <div class="fco-stat-label" data-n="{{ s.matches }}" data-forms="матч|матча|матчей"></div>
  </div>
  <div class="fco-stat">
    <div class="fco-stat-num">{{ s.goals }}</div>
    <div class="fco-stat-label" data-n="{{ s.goals }}" data-forms="гол|гола|голов"></div>
  </div>
  <div class="fco-stat">
    <div class="fco-stat-num">{{ s.assists }}</div>
    <div class="fco-stat-label" data-n="{{ s.assists }}" data-forms="ассист|ассиста|ассистов"></div>
  </div>
  <div class="fco-stat">
    <div class="fco-stat-num">{{ s.yellows }}</div>
    <div class="fco-stat-label" data-n="{{ s.yellows }}" data-forms="жёлтая|жёлтые|жёлтых"></div>
  </div>
</div>

<div class="fco-averages" id="fco-averages">
  <div class="fco-avg-item">
    <span class="fco-avg-value" id="avg-goals">—</span>
    <span class="fco-avg-label">голов / матч</span>
  </div>
  <div class="fco-avg-item">
    <span class="fco-avg-value" id="avg-assists">—</span>
    <span class="fco-avg-label">ассистов / матч</span>
  </div>
  <div class="fco-avg-item">
    <span class="fco-avg-value" id="avg-gp">—</span>
    <span class="fco-avg-label">Г+П / матч</span>
  </div>
  <div class="fco-avg-item">
    <span class="fco-avg-value" id="avg-yellows">—</span>
    <span class="fco-avg-label">жёлтых / матч</span>
  </div>
</div>

{% if page.stats_by_tournament %}
<div class="fco-tournaments">
  <div class="fco-tournaments-header">
    <div>Турнир</div>
    <div>М</div>
    <div>Г</div>
    <div>А</div>
    <div>Ж</div>
  </div>
  {% for t in page.stats_by_tournament %}
  <div class="fco-tournaments-row">
    <div class="fco-tournaments-name">{{ t.name }}</div>
    <div>{{ t.matches }}</div>
    <div>{{ t.goals }}</div>
    <div>{{ t.assists }}</div>
    <div>{{ t.yellows }}</div>
  </div>
  {% endfor %}
</div>
{% endif %}

<div class="fco-info">
  <div class="fco-info-row">
    <div class="fco-info-item">
      <div class="fco-label">Дата рождения</div>
      <div class="fco-value">22.10.2008</div>
    </div>
    <div class="fco-info-item">
      <div class="fco-label">Вес</div>
      <div class="fco-value">72 кг</div>
    </div>
    <div class="fco-info-item">
      <div class="fco-label">Рост</div>
      <div class="fco-value">184 см</div>
    </div>
  </div>
  <div class="fco-status">
    <strong style="color: #1b5e20;">Статус:</strong>
    воспитанник «Академии футбола им. Ю.П. Сёмина» · в команде с зимы 2026 года
  </div>
</div>

<div class="fco-links">
  <a href="/">Главная</a>
  <a href="/team/">Состав</a>
  <a href="/matches/">Матчи</a>
  <a href="/seasons/">Сезоны</a>
  <a href="/opponents/">Соперники</a>
  <a href="/records/">Рекорды</a>
</div>

<script>
  (function () {
    function plural(n, forms) {
      n = Math.abs(n) % 100;
      var n1 = n % 10;
      if (n > 10 && n < 20) return forms[2];
      if (n1 > 1 && n1 < 5) return forms[1];
      if (n1 === 1) return forms[0];
      return forms[2];
    }

    var bd = new Date({{ page.birthdate | date: "%Y" }}, {{ page.birthdate | date: "%-m" | minus: 1 }}, {{ page.birthdate | date: "%-d" }});
    var now = new Date();
    var age = now.getFullYear() - bd.getFullYear();
    var m = now.getMonth() - bd.getMonth();
    if (m < 0 || (m === 0 && now.getDate() < bd.getDate())) age--;

    var ageEl = document.getElementById('fco-age');
    if (ageEl) ageEl.textContent = age + ' ' + plural(age, ['год', 'года', 'лет']);

    document.querySelectorAll('.fco-stat-label').forEach(function (el) {
      var n = parseInt(el.getAttribute('data-n'), 10) || 0;
      var forms = el.getAttribute('data-forms').split('|');
      el.textContent = plural(n, forms);
    });
  })();
</script>

<script>
  (function () {
    var PLAYER_ID = "fateev";
    fetch('/data/matches.json')
      .then(function (r) { return r.json(); })
      .then(function (matches) {
        if (!Array.isArray(matches)) return;
        var played = 0, goals = 0, assists = 0, yellows = 0;

        matches.forEach(function (m) {
          if (m.status === 'canceled' || m.status === 'technical') return;
          var participated = false;

          if (Array.isArray(m.lineup)) {
            participated = m.lineup.indexOf(PLAYER_ID) !== -1;
          }
          if (!participated && Array.isArray(m.subs)) {
            participated = m.subs.some(function (s) {
              return s.player === PLAYER_ID;
            });
          }
          if (!participated) return;

          played++;

          if (Array.isArray(m.events)) {
            m.events.forEach(function (e) {
              if (e.player === PLAYER_ID) {
                if (e.type === 'goal' && e.team !== 'opponent') goals++;
                if (e.type === 'yellow') yellows++;
              }
              if (e.type === 'goal' && e.assist === PLAYER_ID) assists++;
            });
          }
        });

        function avg(n) {
          return played > 0 ? (n / played).toFixed(2) : '—';
        }
        document.getElementById('avg-goals').textContent = avg(goals);
        document.getElementById('avg-assists').textContent = avg(assists);
        document.getElementById('avg-gp').textContent = avg(goals + assists);
        document.getElementById('avg-yellows').textContent = avg(yellows);
      })
      .catch(function () {});
  })();
</script>
