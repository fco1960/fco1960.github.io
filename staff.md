---
layout: single
title: "Персонал клуба"
permalink: /staff/
---

<link href="https://fonts.googleapis.com/css2?family=Russo+One&display=swap" rel="stylesheet">

<style>
  .page__title { display: none; }
  html, body { overflow-x: hidden; }

  .stf-pitch h2,
  .stf-pitch h2::before,
  .stf-pitch h2::after,
  .stf-pitch hr,
  .stf-group-title,
  .stf-group-title::before,
  .stf-group-title::after {
    border: 0 !important;
    border-bottom: 0 !important;
    border-top: 0 !important;
    background: none !important;
    box-shadow: none !important;
    content: none !important;
    text-decoration: none !important;
  }
  .stf-pitch h2 { padding-bottom: 0 !important; }

  .stf-nav {
    max-width: 1200px;
    margin: 0 auto 14px;
    padding: 0 16px;
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    justify-content: center;
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  }

  .stf-nav a {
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

  .stf-nav a:hover { background: #1b5e20; color: #fff; }

  .stf-pitch {
    width: 100%;
    max-width: 1100px;
    margin: 0 auto;
    padding: 20px 16px 60px;
    box-sizing: border-box;
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .stf-group {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 44px;
    width: 100%;
  }

  .stf-group-title {
    text-align: center;
    font-family: 'Russo One', 'Anton', Impact, sans-serif;
    font-size: 1.2em;
    letter-spacing: 4px;
    text-transform: uppercase;
    color: #333;
    margin: 0 0 18px;
  }

  .stf-row {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: flex-start;
    gap: 12px 10px;
    width: 100%;
    max-width: 960px;
    margin: 0 auto;
  }

  .stf-card {
    flex: 0 0 calc((100% - 3 * 10px) / 4);
    max-width: 220px;
    background: #fafcfa;
    border: 1px solid #d8e8d8;
    border-radius: 12px;
    padding: 16px 12px;
    box-sizing: border-box;
    text-align: center;
    transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s;
  }

  .stf-card:hover {
    border-color: #1b5e20;
    box-shadow: 0 4px 14px rgba(27,94,32,0.12);
    transform: translateY(-2px);
  }

  .stf-name {
    font-size: 0.95em;
    line-height: 1.2;
    color: #222;
    margin-bottom: 6px;
  }

  .stf-name .first { font-weight: 400; display: block; }
  .stf-name .last  { font-weight: 700; display: block; }

  .stf-role {
    font-size: 0.78em;
    color: #555;
    line-height: 1.3;
  }

  .stf-badge {
    display: inline-block;
    margin-top: 8px;
    padding: 2px 10px;
    border-radius: 999px;
    font-size: 0.68em;
    text-transform: uppercase;
    letter-spacing: 1px;
    background: #e8f5e9;
    color: #1b5e20;
  }

  @media (min-width: 1200px) {
    .stf-row { max-width: 1100px; }
    .stf-card { flex: 0 0 calc((100% - 5 * 10px) / 6); }
  }

  @media (max-width: 600px) {
    .stf-row { max-width: 360px; gap: 10px 6px; }
    .stf-card { flex: 0 0 calc((100% - 2 * 6px) / 3); padding: 12px 8px; }
    .stf-name { font-size: 0.85em; }
    .stf-role { font-size: 0.72em; }
    .stf-group-title { font-size: 1.05em; }
  }
</style>

<div class="stf-nav">
  <a href="/">Главная</a>
  <a href="/team/">Состав</a>
  <a href="/seasons/">Сезоны</a>
  <a href="/opponents/">Соперники</a>
  <a href="/records/">Рекорды</a>
</div>

<div class="stf-pitch">

  {% assign categories = "coaching|admin|medical" | split: "|" %}
  {% assign titles = "Тренерский штаб|Администрация|Медицинский штаб" | split: "|" %}
  {% assign badges = "Тренеры|Администрация|Медицина" | split: "|" %}

  {% for cat in categories %}
    {% assign title = titles[forloop.index0] %}
    {% assign badge = badges[forloop.index0] %}
    {% assign has_staff = false %}
    {% for s in site.data.staff %}
      {% if s.category == cat %}{% assign has_staff = true %}{% endif %}
    {% endfor %}
    {% if has_staff %}
    <div class="stf-group">
      <h2 class="stf-group-title">{{ title }}</h2>
      <div class="stf-row">
        {% for s in site.data.staff %}
          {% if s.category == cat %}
          <div class="stf-card">
            <div class="stf-name">
              <span class="first">{{ s.first_name }}</span>
              <span class="last">{{ s.last_name }}</span>
            </div>
            <div class="stf-role">{{ s.role }}</div>
            <div class="stf-badge">{{ badge }}</div>
          </div>
          {% endif %}
        {% endfor %}
      </div>
    </div>
    {% endif %}
  {% endfor %}

</div>
