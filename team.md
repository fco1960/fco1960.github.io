---
layout: single
title: "Состав команды"
permalink: /team/
---

<link href="https://fonts.googleapis.com/css2?family=Russo+One&display=swap" rel="stylesheet">

<style>
  .page__title { display: none; }
  html, body { overflow-x: hidden; }

  .tsm-nav {
    max-width: 1200px;
    margin: 0 auto 14px;
    padding: 0 16px;
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    justify-content: center;
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  }

  .tsm-nav a {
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

  .tsm-nav a:hover { background: #1b5e20; color: #fff; }

  .tsm-pitch {
    position: relative;
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px 16px 60px;
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  }

  /* ===== Центральный круг снизу (полукруг вверх) ===== */
  .tsm-field-bottom {
    position: relative;
    height: 40px;
    margin: 30px auto 0;
    max-width: 720px;
    border: 3px solid rgba(143,168,143,0.55);
    border-bottom: none;
    border-radius: 6px 6px 0 0;
  }

  .tsm-field-bottom::before {
    content: "";
    position: absolute;
    left: 50%;
    top: -80px;
    transform: translateX(-50%);
    width: 160px;
    height: 80px;
    border: 3px solid rgba(143,168,143,0.55);
    border-bottom: none;
    border-radius: 160px 160px 0 0 / 80px 80px 0 0;
    background: transparent;
    pointer-events: none;
  }

  .tsm-group {
    position: relative;
    z-index: 1;
    margin-bottom: 44px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  /* ===== Штрафная + вратарская + дуга ===== */
  .tsm-group--gk {
    position: relative;
    padding: 26px 18px 34px;
    border: 3px solid rgba(143,168,143,0.55);
    border-radius: 6px; /* прямоугольник, чуть скруглённые углы */
    margin-bottom: 60px;
  }

  /* дуга перед штрафной (снаружи, вниз) */
  .tsm-group--gk::after {
    content: "";
    position: absolute;
    left: 50%;
    bottom: -28px;
    transform: translateX(-50%);
    width: 160px;
    height: 28px;
    border: 3px solid rgba(143,168,143,0.55);
    border-top: none;
    border-radius: 0 0 160px 160px / 0 0 60px 60px;
    background: transparent;
    pointer-events: none;
  }

  .tsm-group-title {
    text-align: center;
    font-family: 'Russo One', 'Anton', Impact, sans-serif;
    font-size: 1.3em;
    letter-spacing: 4px;
    text-transform: uppercase;
    color: #333;
    margin: 0 0 20px;
    position: relative;
    z-index: 1;
  }

  .tsm-group-title::after {
    content: "";
    display: block;
    width: 54px;
    height: 3px;
    background: #1b5e20;
    margin: 8px auto 0;
    border-radius: 2px;
  }

  .tsm-row {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 12px 8px;
    width: 100%;
    max-width: 1040px;
    margin: 0 auto;
    position: relative;
    z-index: 1;
  }

  .tsm-card {
    display: block;
    flex: 0 0 104px;
    width: 104px;
    text-decoration: none !important;
    color: inherit;
    transition: transform 0.2s ease;
  }

  .tsm-card:hover,
  .tsm-card:focus,
  .tsm-card:active,
  .tsm-card:visited {
    text-decoration: none !important;
    color: inherit;
  }

  .tsm-card:hover { transform: translateY(-3px); }

  .tsm-shield {
    position: relative;
    width: 104px;
    height: 135px;
    background: #fff;
    border: 1px solid #e2e2e2;
    border-radius: 10px 10px 50% 50% / 10px 10px 35% 35%;
    box-shadow: 0 2px 8px rgba(0,0,0,0.06);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-top: 8px;
    box-sizing: border-box;
    transition: background 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
  }

  .tsm-shield::before {
    content: "";
    position: absolute;
    left: 0; right: 0; bottom: 0;
    height: 46%;
    background: linear-gradient(180deg, transparent 0%, #e8f5e9 40%, #c8e6c9 100%);
    z-index: 0;
  }

  .tsm-card:hover .tsm-shield {
    background: #f4fbf4;
    border-color: #1b5e20;
    box-shadow: 0 6px 18px rgba(27,94,32,0.18);
  }

  .tsm-card:active .tsm-shield {
    background: #e8f5e9;
    transform: scale(0.98);
  }

  .tsm-number {
    position: absolute;
    left: 8px;
    bottom: 12px;
    z-index: 2;
    font-family: 'Russo One', Impact, sans-serif;
    font-size: 1.4em;
    line-height: 1;
    color: #1b5e20;
    opacity: 0.9;
  }

  .tsm-name {
    position: relative;
    z-index: 2;
    font-size: 0.72em;
    font-weight: 700;
    text-align: center;
    line-height: 1.12;
    color: #222;
    padding: 0 4px;
    min-height: 2em;
  }

  .tsm-photo {
    position: relative;
    z-index: 1;
    width: 100%;
    height: 64px;
    object-fit: cover;
    object-position: top center;
    margin-top: auto;
  }

  @media (max-width: 600px) {
    .tsm-row { gap: 10px 6px; }
    .tsm-card { flex: 0 0 96px; width: 96px; }
    .tsm-shield { width: 96px; height: 125px; }
    .tsm-number { font-size: 1.3em; left: 6px; bottom: 10px; }
    .tsm-group-title { font-size: 1.05em; }
    .tsm-group--gk { padding: 18px 10px 24px; }
  }
</style>

<div class="tsm-nav">
  <a href="/">Главная</a>
  <a href="/seasons/">Сезоны</a>
  <a href="/opponents/">Соперники</a>
  <a href="/records/">Рекорды</a>
</div>

<div class="tsm-pitch">

  {% assign groups = "Вратари|Защитники|Полузащитники|Нападающие" | split: "|" %}
  {% for group in groups %}
    {% assign has_players = false %}
    {% for p in site.data.players %}
      {% if p.position_group == group %}{% assign has_players = true %}{% endif %}
    {% endfor %}
    {% if has_players %}
    <div class="tsm-group {% if group == 'Вратари' %}tsm-group--gk{% endif %}">
      <h2 class="tsm-group-title">{{ group }}</h2>
      <div class="tsm-row">
        {% for p in site.data.players %}
          {% if p.position_group == group %}
          <a class="tsm-card" href="{{ p.url | default: '#' }}">
            <div class="tsm-shield">
              <div class="tsm-name">{{ p.name }}</div>
              {% if p.photo %}
                <img class="tsm-photo" src="{{ p.photo }}" alt="{{ p.name }}" onerror="this.style.display='none';">
              {% endif %}
              <div class="tsm-number">{{ p.number }}</div>
            </div>
          </a>
          {% endif %}
        {% endfor %}
      </div>
    </div>
    {% endif %}
  {% endfor %}

  <div class="tsm-field-bottom"></div>

  {% assign ungrouped = site.data.players | where_exp: "p", "p.position_group == ''" %}
  {% if ungrouped.size > 0 %}
  <div class="tsm-group">
    <h2 class="tsm-group-title">Остальные</h2>
    <div class="tsm-row">
      {% for p in ungrouped %}
      <a class="tsm-card" href="{{ p.url | default: '#' }}">
        <div class="tsm-shield">
          <div class="tsm-name">{{ p.name }}</div>
          <div class="tsm-number">{{ p.number }}</div>
        </div>
      </a>
      {% endfor %}
    </div>
  </div>
  {% endif %}
</div>
