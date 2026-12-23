---
layout: single
title: "Соперники"
permalink: /opponents/
sidebar: false
---

<link href="https://fonts.googleapis.com/css2?family=Russo+One&display=swap" rel="stylesheet">

<style>
  .page__title { display: none; }
  .op-wrap { max-width: 900px; margin: 0 auto; padding: 20px 16px 60px; font-family: system-ui, sans-serif; }
  .op-title { font-family: 'Russo One', Impact, sans-serif; font-size: 1.5em; letter-spacing: 4px; text-transform: uppercase; color: #333; text-align: center; margin-bottom: 28px; }
  .op-item { display: flex; align-items: center; gap: 14px; padding: 14px 18px; border: 1px solid #d8e8d8; border-radius: 10px; background: #fafcfa; margin-bottom: 10px; text-decoration: none; color: inherit; transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s; }
  .op-item:hover { border-color: #1b5e20; box-shadow: 0 4px 14px rgba(27,94,32,0.12); transform: translateY(-2px); }
  .op-name { flex: 1; font-weight: 700; color: #1b5e20; }
  .op-meta { font-size: 0.8em; color: #777; font-weight: 400; }
  .op-count { font-family: 'Russo One', Impact, sans-serif; color: #1b5e20; flex-shrink: 0; }
  .op-empty { text-align: center; color: #777; padding: 40px 0; }
</style>

<div class="op-wrap">
  <div class="op-title">Соперники</div>

  {% assign ms = site.matches | where_exp: "m", "m.opponent_id != nil" | group_by: "opponent_id" | sort: "name" %}
  {% if ms.size > 0 %}
    {% for g in ms %}
      {% assign opp = site.data.opponents | where: "id", g.name | first %}
      <a class="op-item" href="/opponents/{{ g.name | downcase }}/">
        <span class="op-name">
          {{ opp.name | default: g.name }}
          {% if opp.aliases %}<div class="op-meta">бывш.: {{ opp.aliases | join: ", " }}</div>{% endif %}
        </span>
        <span class="op-count">{{ g.items.size }}{% if g.items.size == 1 %} матч{% elsif g.items.size < 5 %} матча{% else %} матчей{% endif %}</span>
      </a>
    {% endfor %}
  {% else %}
    <div class="op-empty">Соперников в архиве пока нет.</div>
  {% endif %}
</div>
