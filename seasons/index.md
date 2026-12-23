---
layout: single
title: "Сезоны"
permalink: /seasons/
sidebar: false
---

<link href="https://fonts.googleapis.com/css2?family=Russo+One&display=swap" rel="stylesheet">

<style>
  .page__title { display: none; }
  .sn-wrap { max-width: 900px; margin: 0 auto; padding: 20px 16px 60px; font-family: system-ui, sans-serif; }
  .sn-title { font-family: 'Russo One', Impact, sans-serif; font-size: 1.5em; letter-spacing: 4px; text-transform: uppercase; color: #333; text-align: center; margin-bottom: 28px; }
  .sn-item { display: flex; align-items: center; gap: 14px; padding: 16px 18px; border: 1px solid #d8e8d8; border-radius: 10px; background: #fafcfa; margin-bottom: 10px; text-decoration: none; color: inherit; transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s; }
  .sn-item:hover { border-color: #1b5e20; box-shadow: 0 4px 14px rgba(27,94,32,0.12); transform: translateY(-2px); }
  .sn-season { font-family: 'Russo One', Impact, sans-serif; font-size: 1.3em; color: #1b5e20; flex-shrink: 0; }
  .sn-meta { flex: 1; font-size: 0.85em; color: #777; }
</style>

<div class="sn-wrap">
  <div class="sn-title">Сезоны</div>

  {% assign ms = site.matches | where_exp: "m", "m.opponent_id != nil" | group_by: "season" | sort: "name" | reverse %}
  {% for g in ms %}
    {% assign items = g.items | sort: "date" %}
    <a class="sn-item" href="/seasons/{{ g.name }}/">
      <span class="sn-season">{{ g.name }}</span>
      <span class="sn-meta">
        {{ items.first.date | date: "%d.%m.%Y" }} — {{ items.last.date | date: "%d.%m.%Y" }} ·
        {{ g.items.size }}{% if g.items.size == 1 %} матч{% elsif g.items.size < 5 %} матча{% else %} матчей{% endif %}
      </span>
    </a>
  {% endfor %}
</div>
