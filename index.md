---
layout: single
title: "ФК «Орёл» by ОНТВФ"
permalink: /
---

<link href="https://fonts.googleapis.com/css2?family=Russo+One&display=swap" rel="stylesheet">

<style>
  .page__title { display: none; }
  html, body { overflow-x: hidden; }

  .hm-hero {
    position: relative;
    width: 100vw;
    left: 50%;
    transform: translateX(-50%);
    box-sizing: border-box;
    margin-bottom: 36px;
    padding: 60px 8vw;
    color: #fff;
    font-family: 'Russo One', 'Anton', 'Impact', sans-serif;
    background:
      radial-gradient(circle at 82% 25%, rgba(0,0,0,0.40) 0%, rgba(0,0,0,0) 28%),
      radial-gradient(circle at 60% 90%, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0) 22%),
      linear-gradient(100deg, #0f3d16 0%, #1b5e20 45%, #2e7d32 80%, #388e3c 100%);
  }

  .hm-hero h1 {
    font-size: 2.8em;
    line-height: 1.05;
    margin: 0 0 10px;
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .hm-hero p {
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
    font-size: 1em;
    opacity: 0.85;
    margin: 0;
    max-width: 560px;
  }

  .hm-wrap {
    max-width: 1100px;
    margin: 0 auto;
    padding: 0 16px 60px;
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  }

  .hm-section-title {
    font-family: 'Russo One', 'Anton', Impact, sans-serif;
    font-size: 1.3em;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: #333;
    margin: 0 0 18px;
    position: relative;
  }

  .hm-section-title::after {
    content: "";
    display: block;
    width: 44px;
    height: 3px;
    background: #1b5e20;
    margin-top: 8px;
    border-radius: 2px;
  }

  .hm-section { margin-bottom: 42px; }

  .hm-cards {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 16px;
  }

  .hm-card {
    display: block;
    padding: 20px 18px;
    border: 1px solid #d8e8d8;
    border-radius: 12px;
    background: #fafcfa;
    text-decoration: none !important;
    color: inherit;
    transition: transform 0.2s ease, background 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
  }

  .hm-card:hover,
  .hm-card:active {
    transform: translateY(-3px);
    background: linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%);
    border-color: #1b5e20;
    color: #fff;
    box-shadow: 0 6px 18px rgba(27,94,32,0.18);
  }

  .hm-card-title {
    font-weight: 700;
    font-size: 1.05em;
    color: #1b5e20;
    margin-bottom: 6px;
    transition: color 0.2s ease;
  }

  .hm-card-desc {
    font-size: 0.85em;
    color: #666;
    line-height: 1.35;
    transition: color 0.2s ease;
  }

  .hm-card:hover .hm-card-title,
  .hm-card:active .hm-card-title { color: #fff; }

  .hm-card:hover .hm-card-desc,
  .hm-card:active .hm-card-desc { color: rgba(255,255,255,0.85); }

  .hm-facts {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 14px;
    margin-top: 10px;
  }

  .hm-fact {
    background: #e8f5e9;
    border-radius: 10px;
    padding: 16px 12px;
    text-align: center;
  }

  .hm-fact-num {
    font-family: 'Russo One', sans-serif;
    font-size: 1.7em;
    color: #1b5e20;
    line-height: 1;
  }

  .hm-fact-label {
    font-size: 0.72em;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: #555;
    margin-top: 6px;
  }
</style>

<div class="hm-hero">
  <h1>ФК «Орёл» by ОНТВФ</h1>
  <p>История, состав и статистика: сезоны, результаты, соперники и рекорды команды.</p>
</div>

<div class="hm-wrap">

  <div class="hm-section">
    <h2 class="hm-section-title">Разделы</h2>
    <div class="hm-cards">
      <a class="hm-card" href="/seasons/">
        <div class="hm-card-title">Сезоны</div>
        <div class="hm-card-desc">Таблицы, результаты и итоги по каждому году</div>
      </a>
      <a class="hm-card" href="/opponents/">
        <div class="hm-card-title">Соперники</div>
        <div class="hm-card-desc">Очные встречи и баланс побед с учётом переименований</div>
      </a>
      <a class="hm-card" href="/records/">
        <div class="hm-card-title">Рекорды</div>
        <div class="hm-card-desc">Серии побед, беспроигрышные отрезки, лучшие матчи</div>
      </a>
      <a class="hm-card" href="/team/">
        <div class="hm-card-title">Состав</div>
        <div class="hm-card-desc">Текущие игроки команды и их карточки</div>
      </a>
    </div>
  </div>

  <div class="hm-section">
    <h2 class="hm-section-title">Цифры клуба</h2>
    <div class="hm-facts">
      <div class="hm-fact">
        <div class="hm-fact-num">—</div>
        <div class="hm-fact-label">Сезонов в архиве</div>
      </div>
      <div class="hm-fact">
        <div class="hm-fact-num">—</div>
        <div class="hm-fact-label">Матчей всего</div>
      </div>
      <div class="hm-fact">
        <div class="hm-fact-num">—</div>
        <div class="hm-fact-label">Побед</div>
      </div>
      <div class="hm-fact">
        <div class="hm-fact-num">—</div>
        <div class="hm-fact-label">Забитых голов</div>
      </div>
    </div>
  </div>

  <div class="hm-section">
    <h2 class="hm-section-title">Команды и партнёры</h2>
    <div class="hm-cards">
      <a class="hm-card" href="/orel-m/">
        <div class="hm-card-title">«Орёл-М»</div>
        <div class="hm-card-desc">Молодёжная команда: сезоны и результаты</div>
      </a>
      <a class="hm-card" href="/ogu/">
        <div class="hm-card-title">ОрёлГУ</div>
        <div class="hm-card-desc">Студенческая команда: история и результаты</div>
      </a>
      <a class="hm-card" href="/academy/">
        <div class="hm-card-title">Академия им. Сёмина</div>
        <div class="hm-card-desc">ЮФЛ Центр и воспитанники академии</div>
      </a>
    </div>
  </div>

</div>
