---
layout: single
title: "Предпросмотр нового портала ОНТВФ"
permalink: /preview/
---

<link rel="stylesheet" href="{{ '/assets/css/portal.css' | relative_url }}">

{% assign featured_player = site.data.players | where: "id", "fateev" | first %}
{% assign mf_cutoff = site.data.site.season | minus: 22 %}

<div class="ontvf-preview">
  <header class="ontvf-shell ontvf-header">
    <a class="ontvf-brand" href="{{ '/' | relative_url }}" aria-label="На главную">
      <img src="{{ '/FC_Orel_Logo.svg' | relative_url }}" alt="Эмблема ФК «Орёл»">
      <span><strong>ФК «ОРЁЛ»</strong><small>ОНТВФ · независимое фанатское медиа</small></span>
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
  </header>

  <section class="ontvf-hero">
    <div class="ontvf-shell ontvf-hero-grid">
      <div>
        <div class="ontvf-kicker">ОНТВФ · независимое фанатское медиа</div>
        <h1>ОРЁЛ.<br><em>НАША ИСТОРИЯ.</em></h1>
        <p>Матчи, люди, цифры и большая футбольная история Орла — с 1960 года. Независимый взгляд болельщиков, архив и статистика в одном месте.</p>
        <div class="ontvf-actions">
          <a class="ontvf-button" href="{{ '/matches/' | relative_url }}">Матчи и протоколы</a>
          <a class="ontvf-button ontvf-button--ghost" href="https://t.me/eagles_in_Orel" target="_blank" rel="noopener">Telegram ОНТВФ ↗</a>
        </div>
      </div>
      <aside class="ontvf-hero-aside">
        <b>Точка отсчёта</b>
        <span>1960 — ∞</span>
        <p>Единая спортивная история орловской команды. Названия, поколения и эпохи — в общей летописи.</p>
      </aside>
    </div>
  </section>

  <main>
    <section class="ontvf-section ontvf-match-section">
      <div class="ontvf-shell">
        <div class="ontvf-section-head">
          <div><div class="ontvf-kicker ontvf-kicker--dark">Match centre</div><h2>Последний матч</h2></div>
          <a class="ontvf-text-link" href="{{ '/matches/' | relative_url }}">Все матчи →</a>
        </div>
        <article class="ontvf-live-match" id="ontvf-last-match" aria-live="polite">
          <div class="ontvf-loading">Загружаем последний протокол…</div>
        </article>
      </div>
    </section>

    <section class="ontvf-section ontvf-section--paper">
      <div class="ontvf-shell">
        <div class="ontvf-section-head">
          <div><div class="ontvf-kicker ontvf-kicker--dark">The squad</div><h2>Игрок под микроскопом</h2></div>
          <a class="ontvf-text-link" href="{{ '/team/' | relative_url }}">Весь состав →</a>
        </div>
        {% if featured_player %}
        <article class="ontvf-player-feature">
          <div class="ontvf-player-photo">
            <img src="{{ featured_player.photo | relative_url }}" alt="{{ featured_player.name }}" onerror="this.style.display='none';">
            <span class="ontvf-player-number">{{ featured_player.number }}</span>
          </div>
          <div class="ontvf-player-info">
            <div class="ontvf-player-tags">
              <span class="ontvf-tag">{{ featured_player.position }}</span>
              {% assign player_birthyear = featured_player.birthdate | slice: 0, 4 | plus: 0 %}
              {% if player_birthyear >= mf_cutoff %}<span class="ontvf-tag ontvf-tag--mf">МФ · статус ФНЛ</span>{% endif %}
              {% if featured_player.academy %}
                <a class="ontvf-academy-mark" href="{{ '/academy/' | relative_url }}" title="Перейти в раздел Академии им. Ю.П. Сёмина"><img src="{{ '/assets/images/afs.png' | relative_url }}" alt=""> Воспитанник Академии им. Ю.П. Сёмина</a>
              {% endif %}
            </div>
            <a class="ontvf-player-name ontvf-player-name-link" href="{{ featured_player.url | relative_url }}">{{ featured_player.first_name }}<strong>{{ featured_player.last_name }}</strong></a>
            <p>Профиль футболиста, статистика, матчи и личная история в составе «Орла».</p>
            <a class="ontvf-player-link" href="{{ featured_player.url | relative_url }}">Открыть профиль →</a>
          </div>
          <div class="ontvf-player-crest"><img src="{{ '/FC_Orel_Logo.svg' | relative_url }}" alt=""></div>
        </article>
        {% endif %}
      </div>
    </section>

    <section class="ontvf-section ontvf-section--green">
      <div class="ontvf-shell">
        <div class="ontvf-section-head">
          <div><div class="ontvf-kicker">ОНТВФ · авторский контент</div><h2>За пределами поля</h2></div>
          <a class="ontvf-text-link ontvf-text-link--light" href="https://t.me/eagles_in_Orel" target="_blank" rel="noopener">Все публикации →</a>
        </div>
        <div class="ontvf-editorial-grid">
          <article class="ontvf-editorial-card ontvf-editorial-card--main">
            <div class="ontvf-editorial-label">Авторская инфографика</div>
            <h3>Футбол в цифрах.<br>Орёл — в деталях.</h3>
            <p>Календари, итоги матчей, таблицы и бомбардиры — фирменная графика ОНТВФ.</p>
            <a href="https://t.me/eagles_in_Orel" target="_blank" rel="noopener">Смотреть в Telegram ↗</a>
          </article>
          <article class="ontvf-editorial-card ontvf-editorial-card--telegram">
            <div class="ontvf-editorial-label">Публикация ОНТВФ</div>
            <h3>Матчевый архив</h3>
            <p>Протоколы и публикации канала связаны с матчами в базе сайта.</p>
            <a href="https://t.me/eagles_in_Orel" target="_blank" rel="noopener">Открыть Telegram ОНТВФ ↗</a>
          </article>
        </div>
      </div>
    </section>

    <section class="ontvf-section ontvf-section--paper">
      <div class="ontvf-shell">
        <div class="ontvf-section-head"><div><div class="ontvf-kicker ontvf-kicker--dark">Explore</div><h2>Всё об «Орле»</h2></div><p>История клуба и команды с 1960 года</p></div>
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
  </main>

  <footer class="ontvf-footer">
    <div class="ontvf-shell ontvf-footer-row">
      <span>© ОНТВФ · «Орлы не только во Франкфурте»</span>
      <span>Независимое фанатское медиа · <a href="https://t.me/eagles_in_Orel" target="_blank" rel="noopener">eagles_in_Orel</a></span>
    </div>
  </footer>
</div>

<script src="{{ '/assets/js/portal.js' | relative_url }}" defer></script>
