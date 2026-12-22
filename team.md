---
layout: single
---
<link href="https://fonts.googleapis.com/css2?family=Russo+One&display=swap" rel="stylesheet">

<style>
  .page__title { display: none; }
  html, body { overflow-x: hidden; }

  .fco-nav { max-width: 900px; margin: 0 auto 18px; padding: 0 16px; font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; }
  .fco-nav a { display: inline-flex; align-items: center; gap: 6px; color: #1b5e20; text-decoration: none; font-size: 0.9em; font-weight: 600; padding: 6px 12px; border-radius: 999px; border: 1px solid #c8e6c9; background: #f4fbf4; transition: background 0.2s, color 0.2s, border-color 0.2s; }
  .fco-nav a:hover { background: #1b5e20; color: #fff; border-color: #1b5e20; }

  .fco-hero { position: relative; width: 100vw; left: 50%; transform: translateX(-50%); box-sizing: border-box; margin-bottom: 40px; padding: 70px 8vw; min-height: 340px; display: flex; flex-direction: column; justify-content: center; color: #fff; font-family: 'Russo One', 'Anton', 'Impact', sans-serif; background: radial-gradient(circle at 82% 25%, rgba(0,0,0,0.40) 0%, rgba(0,0,0,0) 28%), radial-gradient(circle at 60% 90%, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0) 22%), linear-gradient(100deg, #0f3d16 0%, #1b5e20 45%, #2e7d32 80%, #388e3c 100%); }

  .fco-top { display: flex; align-items: stretch; gap: 16px; position: relative; z-index: 2; flex-wrap: nowrap; }
  .fco-num { font-size: 5.2em; line-height: 0.72; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
  .fco-name { display: flex; flex-direction: column; justify-content: center; gap: 0; text-align: left; position: relative; min-width: 0; }
  .fco-first { font-size: 1.4em; line-height: 0.95; text-transform: uppercase; letter-spacing: 2px; margin: 0; padding: 0; }
  .fco-last { font-size: 2.9em; line-height: 0.92; text-transform: uppercase; letter-spacing: 1px; margin: 0; padding: 0; }

  .fco-marks { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; margin-left: 14px; flex-shrink: 0; align-self: stretch; }
  .fco-mf-wrap { position: relative; display: flex; justify-content: center; }
  .fco-mf { font-family: 'Russo One', 'Anton', Impact, sans-serif; font-weight: 700; font-size: 1.05em; letter-spacing: 1px; color: #9ff0c8; line-height: 1; cursor: default; outline: none; text-shadow: 0 1px 2px rgba(0,0,0,0.15); display: inline-block; }
  .fco-mf:hover, .fco-mf:focus { color: #ffffff; }

  .fco-mf-tip { display: none; position: absolute; left: 50%; top: 100%; transform: translateX(-50%); margin-top: 10px; width: 330px; max-width: 80vw; padding: 12px 14px; background: #ffffff; color: #222; border: 1px solid #c8e6c9; border-radius: 10px; box-shadow: 0 8px 24px rgba(0,0,0,0.18); font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; font-size: 0.78rem; font-weight: 400; line-height: 1.45; text-align: left; z-index: 50; pointer-events: none; }
  .fco-mf-tip strong { color: #1b5e20; }
  .fco-mf-wrap:hover .fco-mf-tip, .fco-mf-wrap:focus-within .fco-mf-tip { display: block; }

  .fco-academy-logo { display: block; height: 30px; width: auto; object-fit: contain; opacity: 0.95; filter: drop-shadow(0 1px 2px rgba(0,0,0,0.15)); transition: opacity 0.2s ease; }
  .fco-academy-logo:hover { opacity: 1; }

  .fco-sub { font-family: sans-serif; font-size: 0.95em; opacity: 0.85; margin-top: 12px; position: relative; z-index: 2; }
  .fco-age { font-family: sans-serif; font-size: 0.95em; opacity: 0.85; margin-top: 4px; position: relative; z-index: 2; }

  /* 4 основные плитки */
  .fco-stats-group {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
    max-width: 900px;
    margin: 0 auto 18px;
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  }

  .fco-stat-tile {
    position: relative;
    background: linear-gradient(160deg, #2e7d32 0%, #1b5e20 100%);
    color: #fff;
    border-radius: 6px;
    padding: 14px 10px 12px;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 78px;
    box-shadow: 0 2px 6px rgba(27,94,32,0.18);
  }

  .fco-stat-tile-label {
    font-size: 0.66em;
    text-transform: uppercase;
    letter-spacing: 1.2px;
    opacity: 0.85;
    margin-bottom: 4px;
    line-height: 1.15;
  }

  .fco-stat-tile-num {
    font-family: 'Russo One', Impact, sans-serif;
    font-size: 1.9em;
    line-height: 1;
  }

  .fco-yellow-badge {
    position: absolute;
    top: 4px;
    right: 6px;
    font-size: 0.95em;
    font-weight: 700;
    line-height: 1;
    cursor: help;
    z-index: 3;
  }
  .fco-yellow-badge--warn { color: #ffd54f; }
  .fco-yellow-badge--ban { color: #ff5252; }

  /* Полная таблица стат */
  .fco-fullstats {
    max-width: 900px;
    margin: 0 auto 28px;
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
    font-size: 0.9em;
    border-top: 1px solid #d8e8d8;
    border-bottom: 1px solid #d8e8d8;
  }
  .fco-fs-row {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 4px;
    border-top: 1px solid #e3efe3;
  }
  .fco-fs-row:first-child { border-top: none; }
  .fco-fs-row b { color: #1b5e20; font-variant-numeric: tabular-nums; }
  .fco-fs-row small { color: #666; font-weight: 400; font-size: 0.85em; }

  .fco-info { max-width: 900px; margin: 0 auto; border: 1px solid #d8e8d8; background: #fafcfa; border-radius: 10px; padding: 22px 26px; }
  .fco-info-row { display: flex; gap: 40px; flex-wrap: wrap; }
  .fco-info-item { flex: 1 1 140px; padding-right: 20px; border-right: 1px solid #e3efe3; }
  .fco-info-item:last-child { border-right: none; padding-right: 0; }
  .fco-label { font-size: 0.7em; letter-spacing: 2px; text-transform: uppercase; color: #777; margin-bottom: 4px; }
  .fco-value { font-size: 1.15em; font-weight: bold; color: #222; }

  .fco-status { margin-top: 18px; padding-top: 14px; border-top: 1px solid #e3efe3; display: flex; flex-wrap: wrap; gap: 10px; align-items: center; font-size: 0.95em; color: #333; }
  .fco-joined { font-size: 0.85em; color: #555; }

  .fco-tournaments { max-width: 900px; margin: 0 auto 28px; border: 1px solid #d8e8d8; border-radius: 10px; overflow: hidden; font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; }
  .fco-tournaments-header { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr 1fr; background: #e8f5e9; padding: 10px 14px; font-size: 0.72em; text-transform: uppercase; letter-spacing: 1px; color: #555; font-weight: 600; }
  .fco-tournaments-row { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr 1fr; padding: 10px 14px; border-top: 1px solid #e3efe3; font-size: 0.9em; color: #333; }
  .fco-tournaments-row:first-of-type { border-top: none; }
  .fco-tournaments-name { font-weight: 600; color: #1b5e20; }

  .fco-links { max-width: 900px; margin: 24px auto 0; display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; }
  .fco-links a { padding: 8px 18px; border: 1px solid #c8e6c9; border-radius: 999px; color: #1b5e20; text-decoration: none; font-size: 0.88em; font-weight: 600; background: #fff; transition: background 0.2s, color 0.2s; }
  .fco-links a:hover { background: #1b5e20; color: #fff; }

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
    .fco-marks { margin-left: 8px; gap: 4px; }
    .fco-mf { font-size: 0.9em; }
    .fco-academy-logo { height: 24px; }
    .fco-stats-group { grid-template-columns: repeat(2, 1fr); }
    .fco-stat-tile { min-height: 68px; padding: 10px 6px; }
    .fco-stat-tile-num { font-size: 1.5em; }
    .fco-fullstats { font-size: 0.82em; }
    .fco-info-item { border-right: none; flex: 1 1 100%; padding-right: 0; }
    .fco-tournaments-header,
    .fco-tournaments-row { grid-template-columns: 2fr 1fr 1fr 1fr 1fr; font-size: 0.75em; padding: 8px 8px; }
  }
</style>

<div class="fco-nav">
  <a href="/team/">← Состав команды</a>
</div>

<div class="fco-hero">
  <div class="fco-top">
    <div class="fco-num">{{ page.number }}</div>
    <div class="fco-name">
      <div class="fco-first">{{ page.first_name }}</div>
      <div class="fco-last">{{ page.last_name }}</div>
    </div>

    {% if page.academy or page.birthdate %}
    <div class="fco-marks">
      {% if page.birthdate %}
      <span class="fco-mf-wrap">
        <span class="fco-mf" id="mf-badge" style="display:none;" tabindex="0"
              data-birthyear="{{ page.birthdate | slice: 0, 4 }}"
              data-cutoff="{{ site.data.site.season | minus: 22 }}">МФ</span>
        <span class="fco-mf-tip" role="tooltip">
          <strong>Молодой футболист («лимитчик»)</strong> — игрок, которому в год проведения турнира исполняется не более 22 лет и который имеет право выступать за сборные команды России. В сезоне {{ site.data.site.season }} Второй лиги «Б» — футболист не старше {{ site.data.site.season | minus: 22 }} года рождения.<br><br>
          На протяжении всего матча на поле в составе команды должно находиться не менее 2 игроков, обладающих данным статусом.
        </span>
      </span>
      {% endif %}
      {% if page.academy %}
      <a href="/academy/" title="Академия им. Ю.П. Сёмина">
        <img class="fco-academy-logo" src="/assets/images/afs.png" alt="Академия им. Ю.П. Сёмина" onerror="this.style.display='none';">
      </a>
      {% endif %}
    </div>
    {% endif %}
  </div>
  <div class="fco-sub">{{ page.position }}</div>
  <div class="fco-age" id="fco-age"></div>
</div>

<div class="fco-stats-group">
  <div class="fco-stat-tile">
    <div class="fco-stat-tile-label">Матчи</div>
    <div class="fco-stat-tile-num" id="st-matches">—</div>
  </div>
  <div class="fco-stat-tile">
    <div class="fco-stat-tile-label">Голы</div>
    <div class="fco-stat-tile-num" id="st-goals">—</div>
  </div>
  <div class="fco-stat-tile">
    <div class="fco-stat-tile-label">Ассисты</div>
    <div class="fco-stat-tile-num" id="st-assists">—</div>
  </div>
  <div class="fco-stat-tile">
    <div class="fco-stat-tile-label">Жёлтые</div>
    <div class="fco-stat-tile-num" id="st-yellows">—</div>
    <span class="fco-yellow-badge" id="yellow-badge" style="display:none;"></span>
  </div>
</div>

<div class="fco-fullstats" id="fco-fullstats">
  <div class="fco-fs-row"><span>Матчей команды в сезоне</span><b id="fs-team-matches">—</b></div>
  <div class="fco-fs-row"><span>В заявке</span><b id="fs-squad">—</b></div>
  <div class="fco-fs-row"><span>В старте</span><b id="fs-starts">—</b></div>
  <div class="fco-fs-row"><span>На замену</span><b id="fs-subs">—</b></div>
  <div class="fco-fs-row"><span>Голы</span><b><span id="fs-goals">—</span> <small>(<span id="fs-goals-avg">—</span>)</small></b></div>
  <div class="fco-fs-row"><span>Ассисты</span><b><span id="fs-assists">—</span> <small>(<span id="fs-assists-avg">—</span>)</small></b></div>
  <div class="fco-fs-row"><span>Г+П</span><b><span id="fs-gp">—</span> <small>(<span id="fs-gp-avg">—</span>)</small></b></div>
  <div class="fco-fs-row"><span>Жёлтые</span><b><span id="fs-yellows">—</span> <small>(<span id="fs-yellows-avg">—</span>)</small></b></div>
  <div class="fco-fs-row"><span>Вторые жёлтые</span><b id="fs-second-yellows">—</b></div>
  <div class="fco-fs-row"><span>Прямые красные</span><b id="fs-direct-reds">—</b></div>
</div>

<div class="fco-tournaments" id="fco-tournaments" style="display:none;">
  <div class="fco-tournaments-header">
    <div>Турнир</div>
    <div>М</div>
    <div>Г</div>
    <div>А</div>
    <div>Ж</div>
  </div>
  <div id="fco-tournaments-body"></div>
</div>

<div class="fco-info">
  <div class="fco-info-row">
    <div class="fco-info-item">
      <div class="fco-label">Дата рождения</div>
      <div class="fco-value">{{ page.birthdate | date: "%d.%m.%Y" }}</div>
    </div>
    <div class="fco-info-item">
      <div class="fco-label">Вес</div>
      <div class="fco-value">{{ page.weight | default: "—" }} кг</div>
    </div>
    <div class="fco-info-item">
      <div class="fco-label">Рост</div>
      <div class="fco-value">{{ page.height | default: "—" }} см</div>
    </div>
  </div>

  {% if page.joined %}
  <div class="fco-status">
    <span class="fco-joined">В клубе: {{ page.joined }}</span>
  </div>
  {% endif %}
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
    var badge = document.getElementById('mf-badge');
    if (!badge) return;

    var birthYear = parseInt(badge.getAttribute('data-birthyear'), 10);
    var cutoff = parseInt(badge.getAttribute('data-cutoff'), 10);
    if (!birthYear || !cutoff) return;

    if (birthYear >= cutoff) {
      badge.style.display = 'inline-block';
    }
  })();
</script>

<script>
  (function () {
    var bdStr = "{{ page.birthdate }}";
    if (!bdStr) return;
    var parts = bdStr.split('-');
    if (parts.length < 3) return;
    var bd = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
    var now = new Date();
    var age = now.getFullYear() - bd.getFullYear();
    var m = now.getMonth() - bd.getMonth();
    if (m < 0 || (m === 0 && now.getDate() < bd.getDate())) age--;

    var forms = ['год', 'года', 'лет'];
    var n = Math.abs(age) % 100;
    var n1 = n % 10;
    var label;
    if (n > 10 && n < 20) label = forms[2];
    else if (n1 > 1 && n1 < 5) label = forms[1];
    else if (n1 === 1) label = forms[0];
    else label = forms[2];

    var ageEl = document.getElementById('fco-age');
    if (ageEl) ageEl.textContent = age + ' ' + label;
  })();
</script>

<script>
  (function () {
    var PLAYER_ID = "{{ page.player_id }}";
    var CURRENT_SEASON = "{{ site.data.site.season }}";
    var SUSPENSION_ACTIVE = {{ site.data.site.yellow_suspension_active | default: true }};
    var YELLOW_RESET = {{ page.yellow_reset | default: false }};

    fetch('/data/matches.json')
      .then(function (r) { return r.json(); })
      .then(function (matches) {
        if (!Array.isArray(matches)) return;

        matches = matches.filter(function (m) {
          return String(m.season) === String(CURRENT_SEASON);
        });

        matches.sort(function (a, b) { return (a.date || '').localeCompare(b.date || ''); });

        var teamMatches = 0;
        var played = 0, starts = 0, subsIn = 0, squad = 0;
        var goals = 0, assists = 0, yellows = 0;
        var secondYellows = 0, directReds = 0;
        var byTournament = {};

        matches.forEach(function (m) {
          if (m.status === 'canceled' || m.status === 'technical') return;
          teamMatches++;

          var inLineup = Array.isArray(m.lineup) && m.lineup.indexOf(PLAYER_ID) !== -1;
          var inSubs = Array.isArray(m.subs) && m.subs.some(function (s) { return s.player === PLAYER_ID; });
          var inSquad = inLineup || inSubs;

          if (inSquad) {
            squad++;
            played++;
            if (inLineup) starts++;
            if (inSubs) subsIn++;
          }

          var tName = m.tournament || 'Прочее';
          if (!byTournament[tName]) byTournament[tName] = { matches: 0, goals: 0, assists: 0, yellows: 0 };

          if (Array.isArray(m.events)) {
            m.events.forEach(function (e) {
              if (e.player === PLAYER_ID) {
                if (e.type === 'goal' && e.team !== 'opponent') { goals++; byTournament[tName].goals++; }
                if (e.type === 'yellow') { yellows++; byTournament[tName].yellows++; }
                if (e.type === 'red') {
                  if (e.detail === 'second_yellow') secondYellows++;
                  else directReds++;
                }
              }
              if (e.type === 'goal' && e.assist === PLAYER_ID) { assists++; byTournament[tName].assists++; }
            });
          }

          if (inSquad) byTournament[tName].matches++;
        });

        function setVal(id, v) { var el = document.getElementById(id); if (el) el.textContent = v; }
        function avg(n) { return played > 0 ? (n / played).toFixed(2) : '—'; }

        setVal('st-matches', played || '—');
        setVal('st-goals', goals || '—');
        setVal('st-assists', assists || '—');
        setVal('st-yellows', yellows || '—');

        setVal('fs-team-matches', teamMatches || '—');
        setVal('fs-squad', squad || '—');
        setVal('fs-starts', starts || '—');
        setVal('fs-subs', subsIn || '—');
        setVal('fs-goals', goals || '—');
        setVal('fs-goals-avg', avg(goals));
        setVal('fs-assists', assists || '—');
        setVal('fs-assists-avg', avg(assists));
        setVal('fs-gp', (goals + assists) || '—');
        setVal('fs-gp-avg', avg(goals + assists));
        setVal('fs-yellows', yellows || '—');
        setVal('fs-yellows-avg', avg(yellows));
        setVal('fs-second-yellows', secondYellows || '—');
        setVal('fs-direct-reds', directReds || '—');

        var yb = document.getElementById('yellow-badge');
        if (yb) {
          if (yellows > 0 && yellows % 4 === 3) {
            yb.textContent = '!';
            yb.className = 'fco-yellow-badge fco-yellow-badge--warn';
            yb.title = 'Риск дисквалификации за перебор жёлтых карточек';
            yb.style.display = 'inline';
          } else if (yellows > 0 && yellows % 4 === 0 && SUSPENSION_ACTIVE && !YELLOW_RESET) {
            yb.textContent = '×';
            yb.className = 'fco-yellow-badge fco-yellow-badge--ban';
            yb.title = 'Дисквалификация за перебор жёлтых карточек';
            yb.style.display = 'inline';
          } else {
            yb.style.display = 'none';
          }
        }

        var tBody = document.getElementById('fco-tournaments-body');
        var tWrap = document.getElementById('fco-tournaments');
        var keys = Object.keys(byTournament);
        if (keys.length > 0) {
          tWrap.style.display = 'block';
          keys.forEach(function (name) {
            var d = byTournament[name];
            var row = document.createElement('div');
            row.className = 'fco-tournaments-row';
            row.innerHTML = '<div class="fco-tournaments-name">' + name + '</div>' +
              '<div>' + d.matches + '</div>' +
              '<div>' + d.goals + '</div>' +
              '<div>' + d.assists + '</div>' +
              '<div>' + d.yellows + '</div>';
            tBody.appendChild(row);
          });
        }
      })
      .catch(function () {});
  })();
</script>
