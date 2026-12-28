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

  .tsm-row {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: flex-start;
    gap: 12px 10px;
    width: 100%;
    max-width: 478px;
    margin: 0 auto;
    padding: 0 16px;
    box-sizing: border-box;
    position: relative;
    z-index: 1;
  }

  @media (min-width: 1024px) {
    .tsm-row { max-width: 934px; }
  }

  @media (max-width: 600px) {
    .tsm-row { max-width: 222px; gap: 10px 6px; }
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
    display: flex;
    align-items: center;
    gap: 5px;
  }

  .tsm-cap {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: #f2c94c;
    color: #6b4d00;
    font-size: 0.62em;
    font-weight: 700;
    line-height: 1;
    box-shadow: 0 1px 3px rgba(0,0,0,0.2);
    cursor: help;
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
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    width: 100%;
    height: 74px;
    object-fit: cover;
    object-position: center top;
    z-index: 1;
  }

  .tsm-status-wrap {
    position: absolute;
    top: 4px;
    right: 4px;
    z-index: 3;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .tsm-status {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    font-size: 0.72em;
    font-weight: 700;
    line-height: 1;
    cursor: help;
    outline: none;
    box-shadow: 0 1px 3px rgba(0,0,0,0.15);
  }

  .tsm-status--yellow_risk { background: #fff3c4; color: #8a6d00; }
  .tsm-status--suspended   { background: #ffd6d6; color: #b71c1c; }
  .tsm-status--injury      { background: #dbeafe; color: #1e40af; }
  .tsm-status--doubtful    { background: #ede9fe; color: #5b21b6; }

  .tsm-status-tip {
    display: none;
    position: absolute;
    right: 0;
    top: 100%;
    margin-top: 6px;
    width: 180px;
    padding: 8px 10px;
    background: #fff;
    color: #222;
    border: 1px solid #d8e8d8;
    border-radius: 8px;
    box-shadow: 0 6px 18px rgba(0,0,0,0.15);
    font-size: 0.72rem;
    line-height: 1.35;
    text-align: left;
    z-index: 10;
    pointer-events: none;
  }

  .tsm-status-wrap:hover .tsm-status-tip,
  .tsm-status-wrap:focus-within .tsm-status-tip { display: block; }

  @media (max-width: 600px) {
    .tsm-card { flex: 0 0 92px; width: 92px; }
    .tsm-shield { height: 120px; }
    .tsm-number { font-size: 1.25em; left: 6px; bottom: 10px; }
    .tsm-group-title { font-size: 1.05em; }
  }
</style>

<div class="tsm-nav">
  <a href="/">Главная</a>
  <a href="/staff/">Персонал</a>
  <a href="/seasons/">Сезоны</a>
  <a href="/opponents/">Соперники</a>
  <a href="/records/">Рекорды</a>
</div>

<div class="tsm-pitch">

  {% assign groups = "Вратари|Защитники|Полузащитники|Нападающие" | split: "|" %}
  {% for group in groups %}
    {% assign group_players = site.data.players | where: "position_group", group | sort: "number_int" %}
    {% if group_players.size > 0 %}
    <div class="tsm-group">
      <h2 class="tsm-group-title">{{ group }}</h2>
      <div class="tsm-row">
        {% for p in group_players %}
          {% unless p.active == false %}
          <a class="tsm-card" href="{{ p.url | default: '#' }}">
            <div class="tsm-shield">
              <div class="tsm-name">
                <span class="tsm-first">{{ p.first_name }}</span>
                <span class="tsm-last">{{ p.last_name }}</span>
              </div>
              {% if p.photo %}
                <img class="tsm-photo" src="{{ p.photo }}" alt="{{ p.name }}" onerror="this.style.display='none';">
              {% endif %}
              <div class="tsm-number">{{ p.number }}{% if p.captain %}<span class="tsm-cap" title="Капитан команды">К</span>{% endif %}</div>

              {% if p.status %}
                {% assign st = site.data.statuses[p.status] %}
                {% if st %}
                <span class="tsm-status-wrap">
                  <span class="tsm-status tsm-status--{{ st.class }}" tabindex="0">{{ st.icon }}</span>
                  <span class="tsm-status-tip">{{ st.label }}</span>
                </span>
                {% endif %}
              {% endif %}

            </div>
          </a>
          {% endunless %}
        {% endfor %}
      </div>
    </div>
    {% endif %}
  {% endfor %}

  {% assign ungrouped = site.data.players | where_exp: "p", "p.position_group == '' and p.active != false" %}
  {% if ungrouped.size > 0 %}
  <div class="tsm-group">
    <h2 class="tsm-group-title">Остальные</h2>
    <div class="tsm-row">
      {% assign ungrouped_sorted = ungrouped | sort: "number_int" %}
      {% for p in ungrouped_sorted %}
      <a class="tsm-card" href="{{ p.url | default: '#' }}">
        <div class="tsm-shield">
          <div class="tsm-name">
            <span class="tsm-first">{{ p.first_name }}</span>
            <span class="tsm-last">{{ p.last_name }}</span>
          </div>
          <div class="tsm-number">{{ p.number }}{% if p.captain %}<span class="tsm-cap" title="Капитан команды">К</span>{% endif %}</div>
          {% if p.status %}
            {% assign st = site.data.statuses[p.status] %}
            {% if st %}
            <span class="tsm-status-wrap">
              <span class="tsm-status tsm-status--{{ st.class }}" tabindex="0">{{ st.icon }}</span>
              <span class="tsm-status-tip">{{ st.label }}</span>
            </span>
            {% endif %}
          {% endif %}
        </div>
      </a>
      {% endfor %}
    </div>
  </div>
  {% endif %}
</div>

<script>
  (function () {
    document.querySelectorAll('.tsm-status').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        el.blur();
        el.focus();
      });
    });
  })();
</script>
