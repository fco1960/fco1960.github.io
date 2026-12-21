---
layout: single
title: "Состав команды"
permalink: /team/
---

<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 20px; padding: 20px;">
  {% for player in site.data.players %}
  <a href="{{ player.url }}" style="text-decoration: none;">
    <div style="border: 1px solid #ddd; padding: 15px; border-radius: 8px; text-align: center; background: #fff; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
      <div style="font-size: 2em; font-weight: bold; color: #2e7d32; margin-bottom: 10px;">{{ player.number }}</div>
      <div style="font-weight: bold; font-size: 1.1em; margin-bottom: 5px; color: #2e7d32;">{{ player.name }}</div>
      <div style="color: #666; font-size: 0.9em; margin-bottom: 10px;">{{ player.position }}</div>
      <div style="font-size: 0.85em; color: #333;">{{ player.stats }}</div>
    </div>
  </a>
  {% endfor %}
</div>
