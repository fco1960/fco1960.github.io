---
layout: single
title: "Предпросмотр нового портала ОНТВФ"
permalink: /preview/
---

<link rel="stylesheet" href="{{ '/assets/css/portal.css' | relative_url }}">

<div class="ontvf-preview">
  <header class="ontvf-shell">
    <div class="ontvf-topline">
      <a class="ontvf-brand" href="{{ '/' | relative_url }}" aria-label="На главную">
        <img src="{{ '/FC_Orel_Logo.svg' | relative_url }}" alt="Эмблема ФК «Орёл»">
        <span><strong>ФК «ОРЁЛ»</strong><small>Независимое фанатское медиа</small></span>
      </a>
      <button class="ontvf-menu" type="button" data-ontvf-menu aria-controls="ontvf-nav" aria-expanded="false">Разделы ☰</button>
      <nav class="ontvf-nav" id="ontvf-nav" aria-label="Основная навигация">
        <a href="{{ '/team/' | relative_url }}">Команда</a>
        <a href="{{ '/matches/' | relative_url }}">Матчи</a>
        <a href="{{ '/seasons/' | relative_url }}">Сезоны</a>
        <a href="{{ '/stats/' | relative_url }}">Статистика</a>
        <a href="{{ '/records/' | relative_url }}">Рекорды</a>
        <a href="{{ '/academy/' | relative_url }}">Академия</a>
      </nav>
    </div>
  </header>

  <section class="ontvf-hero">
    <div class="ontvf-shell ontvf-hero-grid">
      <div>
        <div class="ontvf-kicker">ОНТВФ · Орлы не только во Франкфурте</div>
        <h1>Орёл.<br>Больше, чем клуб.</h1>
        <p>Матчи, люди, цифры и большая футбольная история Орла — с 1960 года. Независимый взгляд болельщиков, архив и статистика в одном месте.</p>
        <div class="ontvf-actions">
          <a class="ontvf-button" href="{{ '/matches/' | relative_url }}">Матчи и протоколы</a>
          <a class="ontvf-button ontvf-button--ghost" href="https://t.me/eagles_in_Orel" target="_blank" rel="noopener">Telegram ОНТВФ ↗</a>
        </div>
      </div>
      <aside class="ontvf-hero-aside">
        <b>Наша отправная точка</b>
        <span>1960 — ∞</span>
        <p>Единая спортивная история орловской команды. Названия, поколения и эпохи — в общей летописи.</p>
      </aside>
    </div>
  </section>

  <section class="ontvf-section">
    <div class="ontvf-shell">
      <div class="ontvf-section-head">
        <h2>Всё об «Орле»</h2>
        <p>Главные разделы портала</p>
      </div>
      <div class="ontvf-grid">
        <a class="ontvf-card" href="{{ '/team/' | relative_url }}"><small>01 / Люди</small><strong>Команда</strong><span>Игроки, профили, статусы и воспитанники Академии имени Сёмина.</span></a>
        <a class="ontvf-card" href="{{ '/matches/' | relative_url }}"><small>02 / На поле</small><strong>Матчи</strong><span>Календарь, результаты, протоколы и события каждой встречи.</span></a>
        <a class="ontvf-card" href="{{ '/seasons/' | relative_url }}"><small>03 / По годам</small><strong>Сезоны</strong><span>Турниры, таблицы и сезонные итоги.</span></a>
        <a class="ontvf-card" href="{{ '/stats/' | relative_url }}"><small>04 / Цифры</small><strong>Статистика</strong><span>Исторические показатели, бомбардиры и командные рекорды.</span></a>
        <a class="ontvf-card" href="{{ '/opponents/' | relative_url }}"><small>05 / Соперники</small><strong>Клубы и встречи</strong><span>История противостояний и результаты очных матчей.</span></a>
        <a class="ontvf-card" href="{{ '/academy/' | relative_url }}"><small>06 / Будущее</small><strong>Академия</strong><span>Воспитанники, молодые футболисты и связь поколений.</span></a>
      </div>
    </div>
  </section>

  <section class="ontvf-section ontvf-section--dark">
    <div class="ontvf-shell">
      <div class="ontvf-section-head">
        <h2>История продолжается</h2>
        <p>Футбол — это люди и память</p>
      </div>
      <div class="ontvf-match">
        <div class="ontvf-team"><img src="{{ '/FC_Orel_Logo.svg' | relative_url }}" alt=""><span>ФК «Орёл»</span></div>
        <div class="ontvf-score">1960</div>
        <div class="ontvf-team"><span>Новая глава</span><img src="{{ '/FC_Orel_Logo.svg' | relative_url }}" alt=""></div>
      </div>
      <p class="ontvf-match-note">Это концептуальный блок-заглушка, не карточка реального матча.</p>
      <div class="ontvf-media-note">
        <strong>ОНТВФ — «Орлы не только во Франкфурте»</strong>
        <p>Независимое фанатское медиа. Не является официальным сайтом клуба. Следи за публикациями, авторской инфографикой и новостями в Telegram.</p>
        <p><a href="https://t.me/eagles_in_Orel" target="_blank" rel="noopener">t.me/eagles_in_Orel ↗</a></p>
      </div>
    </div>
  </section>

  <footer class="ontvf-footer">
    <div class="ontvf-shell ontvf-footer-row">
      <span>© ОНТВФ · «Орлы не только во Франкфурте»</span>
      <span>История ФК «Орёл» · <a href="https://t.me/eagles_in_Orel" target="_blank" rel="noopener">eagles_in_Orel</a></span>
    </div>
  </footer>
</div>

<script src="{{ '/assets/js/portal.js' | relative_url }}" defer></script>
