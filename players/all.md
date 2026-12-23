---
layout: single
title: "Реестр игроков"
permalink: /players/all/
---

<link href="https://fonts.googleapis.com/css2?family=Russo+One&display=swap" rel="stylesheet">
<style>
  .rg-wrap { max-width: 900px; margin: 0 auto; padding: 20px 16px 60px; font-family: system-ui, sans-serif; }
  .rg-search { width: 100%; padding: 12px 16px; border: 1px solid #c8e6c9; border-radius: 999px; font-size: 1em; margin-bottom: 24px; box-sizing: border-box; outline: none; }
  .rg-search:focus { border-color: #1b5e20; }
  .rg-letter { font-family: 'Russo One', Impact, sans-serif; color: #1b5e20; font-size: 1.3em; margin: 22px 0 8px; }
  .rg-item { display: flex; align-items: center; gap: 12px; padding: 10px 14px; border: 1px solid #d8e8d8; border-radius: 8px; margin-bottom: 6px; background: #fff; transition: border-color .2s; }
  .rg-item:hover { border-color: #1b5e20; }
  .rg-num { font-family: 'Russo One', Impact, sans-serif; color: #1b5e20; width: 34px; text-align: center; }
  .rg-item a { color: #222; font-weight: 600; text-decoration: none; }
  .rg-item a:hover { color: #1b5e20; }
  .rg-pos { margin-left: auto; font-size: 0.8em; color: #777; }
</style>

<div class="rg-wrap">
  <input class="rg-search" id="rg-search" type="text" placeholder="Найти игрока…">
  <div id="rg-list">
{% assign sorted = site.data.players | sort: "last_name" %}
{% assign prev = "" %}
{% for pl in sorted %}
{% assign letter = pl.last_name | slice: 0, 1 %}
{% if letter != prev %}<div class="rg-letter">{{ letter }}</div>{% assign prev = letter %}{% endif %}
    <div class="rg-item" data-search="{{ pl.name | downcase }} {{ pl.position | downcase }}">
      <span class="rg-num">{{ pl.number }}</span>
      <a href="{{ pl.url }}">{{ pl.name }}</a>
      <span class="rg-pos">{{ pl.position }}</span>
    </div>
{% endfor %}
  </div>
</div>

<script>
  document.getElementById('rg-search').addEventListener('input', function () {
    var q = this.value.toLowerCase();
    document.querySelectorAll('#rg-list .rg-item').forEach(function (el) {
      el.style.display = el.getAttribute('data-search').indexOf(q) > -1 ? '' : 'none';
    });
  });
</script>
