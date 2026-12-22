---
layout: single
title: "Состав команды"
permalink: /team/
sidebar: false
---

<link href="https://fonts.googleapis.com/css2?family=Russo+One&display=swap" rel="stylesheet">

<style>
  .page__title { display: none; }
  html, body { overflow-x: hidden; }

  /* Убиваем полоски/подчёркивания темы */
  .tsm-pitch h2,
  .tsm-pitch h2::before,
  .tsm-pitch h2::after,
  .tsm-pitch hr,
  .tsm-group-title,
  .tsm-group-title::before,
  .tsm-group-title::after {
    border: 0 !important;
    border-bottom: 0 !important;
    border-top: 0 !important;
    background: none !important;
    box-shadow: none !important;
    content: none !important;
  }
  .tsm-pitch h2 { padding-bottom: 0 !important; }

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

  /* Выходим на всю ширину экрана, как hero в карточке игрока */
  .tsm-pitch {
    position: relative;
    width: 100vw;
    left: 50%;
    transform: translateX(-50%);
    margin: 0;
    padding: 20px 0 60px;
    box-sizing: border-box;
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    overflow-x: hidden;
  }

  .tsm-group {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 48px;
    width: 100%;
    text-align: center;
  }

  .tsm-group-title {
    text-align: center;
    font-family: 'Russo One', 'Anton', Impact, sans-serif;
    font-size: 1.25em;
    letter-spacing: 4px;
    text-transform: uppercase;
    color: #333;
    margin: 0 0 18px;
    position: relative;
    z-index: 2;
  }

  /* ===== Разметка поля: отдельные SVG на своих группах ===== */

  .tsm-group--gk {
    padding-bottom: 90px;
  }

  .tsm-group--gk::before {
    content: "";
    position: absolute;
    left: 50%;
    top: 0;
    transform: translateX(-50%);
    width: 100%;
    max-width: 500px;
    height: 300px;
    pointer-events: none;
    z-index: 0;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 500 300' preserveAspectRatio='xMidYMid meet'%3E%3Cg fill='none' stroke='%2399a999' stroke-width='3' opacity='0.55'%3E%3Crect x='50' y='0' width='400' height='250' rx='8'/%3E%3Crect x='140' y='0' width='220' height='100' rx='6'/%3E%3Cpath d='M 120 250 A 130 130 0 0 0 380 250'/%3E%3C/g%3E%3C/svg%3E");
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center top;
  }

  .tsm-group--mid {
    padding: 20px 0;
  }

  .tsm-group--mid::before {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 320px;
    height: 320px;
    pointer-events: none;
    z-index: 0;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 320' preserveAspectRatio='xMidYMid meet'%3E%3Ccircle cx='160' cy='160' r='150' fill='none' stroke='%2399a999' stroke-width='3' opacity='0.55'/%3E%3C/svg%3E");
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
  }

  .tsm-coach::before,
  .tsm-coach::after {
    display: none !important;
    content: none !important;
  }

  /* ===== Сетка карточек ===== */
  .tsm-row {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: flex-start;
    gap: 12px 10px;
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 16px;
    box-sizing: border-box;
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
    width: 100%;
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
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
    font-size: 0.72em;
    text-align: center;
    line-height: 1.15;
    color: #222;
    padding: 0 4px;
    min-height: 2.2em;
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 100%;
  }

  .tsm-first { font-weight: 400; display: block; }
  .tsm-last { font-weight: 700; display: block; }

  .tsm-photo {
    position: relative;
    z-index: 1;
    width: 100%;
    height: 62px;
    object-fit: cover;
    object-position: top center;
    margin-top: auto;
  }

  @media (max-width: 600px) {
    .tsm-card { flex: 0 0 92px; width: 92px; }
    .tsm-shield { height: 120px; }
    .tsm-number { font-size: 1.25em; left: 6px; bottom: 10px; }
    .tsm-group-title { font-size: 1.05em; }
    .tsm-group--gk::before { max-width: 340px; height: 260px; }
    .tsm-group--mid::before { width: 220px; height: 220px; }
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
    <div class="tsm-group
      {% if group == 'Вратари' %}tsm-group--gk{% endif %}
      {% if group == 'Полузащитники' %}tsm-group--mid{% endif %}
    ">
      <h2 class="tsm-group-title">{{ group }}</h2>
      <div class="tsm-row">
        {% for p in site.data.players %}
          {% if p.position_group == group %}
          <a class="tsm-card" href="{{ p.url | default: '#' }}">
            <div class="tsm-shield">
              <div class="tsm-name">
                <span class="tsm-first">{{ p.first_name }}</span>
                <span class="tsm-last">{{ p.last_name }}</span>
              </div>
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
    <div class="tsm-row">
      {% for p in ungrouped %}
      <a class="tsm-card" href="{{ p.url | default: '#' }}">
        <div class="tsm-shield">
          <div class="tsm-name">
            <span class="tsm-first">{{ p.first_name }}</span>
            <span class="tsm-last">{{ p.last_name }}</span>
          </div>
          <div class="tsm-number">{{ p.number }}</div>
        </div>
      </a>
      {% endfor %}
    </div>
  </div>
  {% endif %}

  {% assign staff = site.data.players | where: "position_group", "Тренерский штаб" %}
  {% if staff.size > 0 %}
  <div class="tsm-group tsm-coach">
    <h2 class="tsm-group-title">Главный тренер</h2>
    <div class="tsm-row">
      {% for p in staff %}
      <a class="tsm-card" href="{{ p.url | default: '#' }}">
        <div class="tsm-shield">
          <div class="tsm-name">
            <span class="tsm-first">{{ p.first_name }}</span>
            <span class="tsm-last">{{ p.last_name }}</span>
          </div>
          {% if p.photo %}
            <img class="tsm-photo" src="{{ p.photo }}" alt="{{ p.name }}" onerror="this.style.display='none';">
          {% endif %}
          <div class="tsm-number">{{ p.number }}</div>
        </div>
      </a>
      {% endfor %}
    </div>
  </div>
  {% endif %}
</div>
