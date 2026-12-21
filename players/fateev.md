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
---

<link href="https://fonts.googleapis.com/css2?family=Russo+One&display=swap" rel="stylesheet">

<style>
  .page__title { display: none; }
  html, body { overflow-x: hidden; }

  .fco-hero {
    position: relative;
    width: 100vw;
    left: 50%;
    transform: translateX(-50%);
    box-sizing: border-box;
    margin-bottom: 40px;
    padding: 55px 8vw;
    color: #fff;
    font-family: 'Russo One', 'Anton', 'Impact', sans-serif;
    background:
      radial-gradient(circle at 82% 25%, rgba(0,0,0,0.40) 0%, rgba(0,0,0,0) 28%),
      radial-gradient(circle at 60% 90%, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0) 22%),
      linear-gradient(100deg, #0f3d16 0%, #1b5e20 45%, #2e7d32 80%, #388e3c 100%);
  }

  .fco-top {
    display: flex;
    align-items: stretch;
    gap: 18px;
    min-height: 0;
  }

  .fco-num {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 5.2em;
    line-height: 0.9;
    flex-shrink: 0;
  }

  .fco-name {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    text-align: left;
  }

  .fco-first,
  .fco-last {
    margin: 0;
    padding: 0;
    text-align: left;
    line-height: 1;
  }

  .fco-first {
    font-size: 1.5em;
    text-transform: uppercase;
    letter-spacing: 2px;
  }

  .fco-last {
    font-size: 2.7em;
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .fco-sub { font-family: sans-serif; font-size: 0.95em; opacity: 0.85; margin-top: 12px; }
  .fco-age { font-family: sans-serif; font-size: 0.95em; opacity: 0.85; margin-top: 4px; }

  .fco-photo {
    position: absolute;
    right: 8vw;
    top: 50%;
    transform: translateY(-50%);
    width: 180px;
    height: 180px;
    border-radius: 50%;
    background: rgba(255,255,255,0.15);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2.8em;
    border: 3px solid rgba(255,255,255,0.4);
  }

  .fco-stats {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
    gap: 15px;
    margin-bottom: 20px;
  }

  .fco-stat { background: #e8f5e9; border-radius: 8px; padding: 15px 10px; text-align: center; }
  .fco-stat-num { font-size: 1.8em; font-weight: bold; color: #1b5e20; }
  .fco-stat-label { color: #555; font-size: 0.85em; }

  .fco-info { border: 1px solid #c8e6c9; background: #fafcfa; border-radius: 10px; padding: 22px; }
  .fco-info-row { display: flex; gap: 50px; flex-wrap: wrap; }
  .fco-label { font-size: 0.75em; letter-spacing: 2px; text-transform: uppercase; color: #777; margin-bottom: 4px; }
  .fco-value { font-size: 1.15em; font-weight: bold; color: #222; }

  @media (max-width: 900px) {
    .fco-photo { width: 140px; height: 140px; font-size: 2.2em; }
    .fco-num { font-size: 4.2em; }
    .fco-first { font-size: 1.2em; }
    .fco-last { font-size: 2.1em; }
  }

  @media (max-width: 600px) {
    .fco-photo { display: none; }
  }
</style>

{% assign s = page.stats %}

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
  <div class="fco-photo">17</div>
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

<div class="fco-info">
  <div class="fco-info-row">
    <div>
      <div class="fco-label">Дата рождения</div>
      <div class="fco-value">22.10.2008</div>
    </div>
    <div>
      <div class="fco-label">Вес</div>
      <div class="fco-value">72 кг</div>
    </div>
    <div>
      <div class="fco-label">Рост</div>
      <div class="fco-value">184 см</div>
    </div>
  </div>
  <div style="margin-top: 15px;">
    <strong style="color: #1b5e20;">Статус:</strong>
    воспитанник «Академии футбола им. Ю.П. Сёмина» · в команде с зимы 2026 года
  </div>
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
