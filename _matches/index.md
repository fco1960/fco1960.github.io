---
layout: single
title: "Матчи"
permalink: /matches/
---

<link href="https://fonts.googleapis.com/css2?family=Russo+One&display=swap" rel="stylesheet">

<style>
  .page__title { display: none; }
  html, body { overflow-x: hidden; }

  .ml-wrap {
    max-width: 1100px;
    margin: 0 auto;
    padding: 20px 16px 60px;
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  }

  .ml-title {
    font-family: 'Russo One', 'Anton', Impact, sans-serif;
    font-size: 1.5em;
    letter-spacing: 4px;
    text-transform: uppercase;
    color: #333;
    text-align: center;
    margin-bottom: 28px;
  }

  .ml-list { display: grid; gap: 10px; }

  .ml-item {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 14px 18px;
    border: 1px solid #d8e8d8;
    border-radius: 10px;
    background: #fafcfa;
    transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s;
  }

  .ml-item:hover {
    border-color: #1b5e20;
    box-shadow: 0 4px 14px rgba(27,94,32,0.12);
    transform: translateY(-2px);
  }

  .ml-main {
    display: flex;
    align-items: center;
    gap: 14px;
    flex: 1;
    text-decoration: none !important;
    color: inherit;
  }

  .ml-date {
    width: 92px;
    flex-shrink: 0;
    font-size: 0.82em;
    color: #777;
    font-variant-numeric: tabular-nums;
  }

  .ml-opponent { flex: 1; font-weight: 600; color: #1b5e20; }

  .ml-tournament { font-size: 0.8em; color: #666; margin-top: 2px; font-weight: 400; }

  .ml-score {
    font-family: 'Russo One', Impact, sans-serif;
    font-size: 1.3em;
    color: #222;
    flex-shrink: 0;
  }

  .ml-protocol {
    display: inline-flex; align-items: center; justify-content: center;
    width: 26px; height: 26px;
    border-radius: 50%;
    background: #e8f5e9;
    color: #1b5e20;
    text-decoration: none;
    font-size: 0.85em;
    margin-left: 8px;
    flex-shrink: 0;
  }
  .ml-protocol:hover { background: #1b5e20; color: #fff; }

  .ml-empty { text-align: center; color: #777; padding: 40px 0; }
</style>

<div class="ml-wrap">
  <div class="ml-title">Матчи</div>

  {% assign matches = site.matches | where_exp: "m", "m.opponent_id != nil" | sort: "date" | reverse %}
  {% if matches.size > 0 %}
  <div class="ml-list">
    {% for m in matches %}
    <div class="ml-item">
      <a class="ml-main" href="{{ m.url }}">
        <div class="ml-date">{{ m.date | date: "%d.%m.%Y" }}</div>
        <div class="ml-opponent">
          {{ m.opponent_id }}
          {% if m.tournament %}<div class="ml-tournament">{{ m.tournament }}{% if m.stage %} · {{ m.stage }}{% endif %}</div>{% endif %}
        </div>
        <div class="ml-score">{% if m.home %}{{ m.goals_for }} : {{ m.goals_against }}{% else %}{{ m.goals_against }} : {{ m.goals_for }}{% endif %}</div>

      </a>
      {% if m.protocol_url %}
      <a class="ml-protocol" href="{{ m.protocol_url }}" target="_blank" rel="noopener" title="Официальный протокол">↗</a>
      {% endif %}
    </div>
    {% endfor %}
  </div>
  {% else %}
  <div class="ml-empty">Матчей в архиве пока нет.</div>
  {% endif %}
</div>
