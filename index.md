---
layout: single
title: "История ФК Орёл"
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
    transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
  }

  .hm-card:hover {
    transform: translateY(-3px);
    border-color: #1b5e20;
    box-shadow: 0 6px 18px rgba(27,94,32,0.12);
  }

  .hm-card-title {
    font-weight: 700;
    font-size: 1.05em;
    color: #1b5e20;
    margin-bottom: 6px;
  }

  .hm-card-desc {
    font-size: 0.85em;
    color: #666;
    line-height: 1.35;
  }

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

  .hm-links {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 8px;
  }

  .hm-links a {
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

  .hm-links a:hover {
    background: #1b5e20;
    color: #fff;
  }
</style>

<div class="hm-hero">
  <h1>История ФК «Орёл»</h1>
  <p>Полный архив: сезоны, результаты, таблицы, соперники и рекорды команды от основания до наших дней.</p>
</div>

<div class="hm-wrap">

  <div class="hm-section">
    <h2 class="hm-section-title">Разделы архива</h2>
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
    <h2 class="hm-section-title">Быстрые переходы</h2>
    <div class="hm-links">
      <a href="/seasons/">Сезоны</a>
      <a href="/opponents/">Соперники</a>
      <a href="/records/">Рекорды</a>
      <a href="/team/">Состав</a>
    </div>
  </div>

</div>
