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

  /* Разметка: два SVG-слоя, не растягиваются */
  .tsm-pitch::before {
    content: "";
    position: absolute;
    left: 0; right: 0; top: 0;
    height: 260px;
    pointer-events: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 260' preserveAspectRatio='xMidYMid meet'%3E%3Cg fill='none' stroke='%2399a999' stroke-width='3' opacity='0.6'%3E%3Crect x='350' y='0' width='500' height='240'/%3E%3Crect x='430' y='0' width='340' height='120'/%3E%3Cpath d='M500 240 A100 100 0 0 0 700 240'/%3E%3C/g%3E%3C/svg%3E");
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center top;
    z-index: 0;
  }

  .tsm-pitch::after {
    content: "";
    position: absolute;
    left: 0; right: 0; bottom: 0;
    height: 260px;
    pointer-events: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 260' preserveAspectRatio='xMidYMid meet'%3E%3Cg fill='none' stroke='%2399a999' stroke-width='3' opacity='0.6'%3E%3Ccircle cx='600' cy='260' r='180'/%3E%3Cline x1='0' y1='260' x2='1200' y2='260'/%3E%3C/g%3E%3C/svg%3E");
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center bottom;
    z-index: 0;
  }

  .tsm-group {
    position: relative;
    z-index: 1;
    margin-bottom: 52px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .tsm-group-title {
    text-align: center;
    font-family: 'Russo One', 'Anton', Impact, sans-serif;
    font-size: 1.4em;
    letter-spacing: 4px;
    text-transform: uppercase;
    color: #333;
    margin: 0 0 24px;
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
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
    gap: 14px 10px;
    justify-items: center;
    justify-content: center;
    width: 100%;
    max-width: 1100px;
    margin: 0 auto;
  }

  .tsm-card {
    display: block;
    width: 100%;
    max-width: 120px;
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
    width: 100%;
    height: 155px;
    background: #fff;
    border: 1px solid #e2e2e2;
    border-radius: 12px 12px 50% 50% / 12px 12px 35% 35%;
    box-shadow: 0 2px 10px rgba(0,0,0,0.06);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-top: 10px;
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
    left: 10px;
    bottom: 16px;
    z-index: 2;
    font-family: 'Russo One', Impact, sans-serif;
    font-size: 1.6em;
    line-height: 1;
    color: #1b5e20;
    opacity: 0.9;
  }

  .tsm-name {
    position: relative;
    z-index: 2;
    font-size: 0.78em;
    font-weight: 700;
    text-align: center;
    line-height: 1.12;
    color: #222;
    padding: 0 5px;
    min-height: 2em;
  }

  .tsm-photo {
    position: relative;
    z-index: 1;
    width: 100%;
    height: 72px;
    object-fit: cover;
    object-position: top center;
    margin-top: auto;
  }

  @media (max-width: 600px) {
    .tsm-grid { grid-template-columns: repeat(3, 1fr); gap: 12px 8px; }
    .tsm-card { max-width: none; }
    .tsm-shield { height: 145px; }
    .tsm-number { font-size: 1.4em; left: 8px; bottom: 12px; }
    .tsm-group-title { font-size: 1.15em; }
  }
</style>

<div class="tsm-nav">
  <a href="/">Главная</a>
  <a href="/seasons/">Сезоны</a>
  <a href="/opponents/">Соперники</a>
  <a href="/records/">Рекорды</a>
</div>

{% assign groups = "Вратари|Защитники|Полузащитники|Нападающие" | split: "|" %}

<div class="tsm-pitch">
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

  {% assign ungrouped = site.data.players | where_exp: "p", "p.position_group == ''" %}
  {% if ungrouped.size > 0 %}
  <div class="tsm-group">
    <h2 class="tsm-group-title">Остальные</h2>
    <div class="tsm-grid">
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
