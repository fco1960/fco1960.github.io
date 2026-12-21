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
    margin: 0 auto 10px;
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

  .tsm-nav a:hover {
    background: #1b5e20;
    color: #fff;
  }

  .tsm-wrap {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px 16px 60px;
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  }

  .tsm-group { margin-bottom: 48px; }

  .tsm-group-title {
    text-align: center;
    font-family: 'Russo One', 'Anton', Impact, sans-serif;
    font-size: 1.5em;
    letter-spacing: 4px;
    text-transform: uppercase;
    color: #333;
    margin: 0 0 28px;
    position: relative;
  }

  .tsm-group-title::after {
    content: "";
    display: block;
    width: 60px;
    height: 3px;
    background: #1b5e20;
    margin: 10px auto 0;
    border-radius: 2px;
  }

  .tsm-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
    gap: 22px 18px;
    justify-items: center;
  }

  .tsm-card {
    display: block;
    width: 190px;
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

  .tsm-card:hover { transform: translateY(-4px); }

  .tsm-shield {
    position: relative;
    width: 190px;
    height: 230px;
    background: #fff;
    border: 1px solid #e2e2e2;
    border-radius: 14px 14px 50% 50% / 14px 14px 35% 35%;
    box-shadow: 0 2px 10px rgba(0,0,0,0.06);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-top: 14px;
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
    transition: opacity 0.25s ease;
  }

  .tsm-card:hover .tsm-shield {
    background: #f4fbf4;
    border-color: #1b5e20;
    box-shadow: 0 6px 20px rgba(27,94,32,0.18);
  }

  .tsm-card:active .tsm-shield {
    background: #e8f5e9;
    transform: scale(0.98);
  }

  .tsm-number {
    position: absolute;
    left: 18px;
    bottom: 26px;
    z-index: 2;
    font-family: 'Russo One', Impact, sans-serif;
    font-size: 2.1em;
    line-height: 1;
    color: #1b5e20;
    opacity: 0.9;
  }

  .tsm-name {
    position: relative;
    z-index: 2;
    font-size: 0.95em;
    font-weight: 700;
    text-align: center;
    line-height: 1.15;
    color: #222;
    padding: 0 8px;
    min-height: 2.3em;
  }

  .tsm-photo {
    position: relative;
    z-index: 1;
    width: 100%;
    height: 110px;
    object-fit: cover;
    object-position: top center;
    margin-top: auto;
  }

  .tsm-photo-placeholder {
    position: relative;
    z-index: 1;
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: #e8f5e9;
    border: 2px solid #c8e6c9;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Russo One', sans-serif;
    font-size: 1.1em;
    color: #1b5e20;
    margin: auto auto 22px;
  }

  @media (max-width: 600px) {
    .tsm-grid { grid-template-columns: repeat(2, 1fr); gap: 14px 10px; }
    .tsm-card, .tsm-shield { width: 100%; }
    .tsm-shield { height: 200px; }
    .tsm-number { font-size: 1.8em; left: 12px; bottom: 22px; }
    .tsm-group-title { font-size: 1.2em; }
  }
</style>

<div class="tsm-nav">
  <a href="/">Главная</a>
  <a href="/seasons/">Сезоны</a>
  <a href="/opponents/">Соперники</a>
  <a href="/records/">Рекорды</a>
</div>

{% assign groups = "Вратари|Защитники|Полузащитники|Нападающие" | split: "|" %}

<div class="tsm-wrap">
  {% for group in groups %}
    {% assign has_players = false %}
    {% for p in site.data.players %}
      {% if p.position_group == group %}{% assign has_players = true %}{% endif %}
    {% endfor %}
    {% if has_players %}
    <div class="tsm-group">
      <h2 class="tsm-group-title">{{ group }}</h2>
      <div class="tsm-grid">
        {% for p in site.data.players %}
          {% if p.position_group == group %}
          <a class="tsm-card" href="{{ p.url | default: '#' }}">
            <div class="tsm-shield">
              <div class="tsm-name">{{ p.name }}</div>
              {% if p.photo %}
                <img class="tsm-photo" src="{{ p.photo }}" alt="{{ p.name }}">
              {% else %}
                <div class="tsm-photo-placeholder"></div>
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

  {% assign ungrouped = site.data.players | where_exp: "p", "p.position_group == ''" %}
  {% if ungrouped.size > 0 %}
  <div class="tsm-group">
    <h2 class="tsm-group-title">Остальные</h2>
    <div class="tsm-grid">
      {% for p in ungrouped %}
      <a class="tsm-card" href="{{ p.url | default: '#' }}">
        <div class="tsm-shield">
          <div class="tsm-name">{{ p.name }}</div>
          <div class="tsm-photo-placeholder"></div>
          <div class="tsm-number">{{ p.number }}</div>
        </div>
      </a>
      {% endfor %}
    </div>
  </div>
  {% endif %}
</div>
