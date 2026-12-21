---
layout: single
title: "Максим Фатеев"
permalink: /players/fateev/
birthdate: 2008-10-22
---

<link href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;700&display=swap" rel="stylesheet">

<style>
  .page__title { display: none; }
  .fco-hero {
    width: 100vw;
    margin-left: calc(-50vw + 50%);
    padding: 45px 8vw;
    color: #fff;
    font-family: 'Oswald', sans-serif;
    background:
      radial-gradient(circle at 82% 25%, rgba(0,0,0,0.40) 0%, rgba(0,0,0,0) 28%),
      radial-gradient(circle at 60% 90%, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0) 22%),
      linear-gradient(100deg, #0f3d16 0%, #1b5e20 45%, #2e7d32 80%, #388e3c 100%);
  }
  .fco-first { font-size: 1.3em; font-weight: 400; letter-spacing: 3px; text-transform: uppercase; opacity: 0.85; }
  .fco-last { font-size: 4.2em; font-weight: 700; line-height: 1.05; letter-spacing: 1px; }
  .fco-num { font-size: 1.6em; font-weight: 500; opacity: 0.9; }
  .fco-photo {
    width: 150px; height: 150px; border-radius: 50%;
    background: rgba(255,255,255,0.15);
    display: flex; align-items: center; justify-content: center;
    font-size: 2.6em; font-weight: 700; flex-shrink: 0;
    border: 3px solid rgba(255,255,255,0.4);
  }
</style>

{% assign bd = page.birthdate | date: "%s" | plus: 0 %}
{% assign now = site.time | date: "%s" | plus: 0 %}
{% assign age = now | minus: bd | divided_by: 31557600 %}

<div class="fco-hero">
  <div style="display: flex; align-items: center; gap: 30px;">
    <div style="flex: 1;">
      <div class="fco-num">#17</div>
      <div class="fco-first">Максим</div>
      <div class="fco-last">Фатеев</div>
      <div style="font-size: 1.1em; opacity: 0.85; margin-top: 5px;">Нападающий · Возраст: {{ age }}</div>
    </div>
    <div class="fco-photo">17</div>
  </div>
</div>

<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(110px, 1fr)); gap: 15px; margin-bottom: 20px;">
  <div style="background: #e8f5e9; border-radius: 8px; padding: 15px 10px; text-align: center;">
    <div style="font-size: 1.8em; font-weight: bold; color: #1b5e20;">30</div>
    <div style="color: #555; font-size: 0.85em;">матчей</div>
  </div>
  <div style="background: #e8f5e9; border-radius: 8px; padding: 15px 10px; text-align: center;">
    <div style="font-size: 1.8em; font-weight: bold; color: #1b5e20;">1</div>
    <div style="color: #555; font-size: 0.85em;">гол</div>
  </div>
  <div style="background: #e8f5e9; border-radius: 8px; padding: 15px 10px; text-align: center;">
    <div style="font-size: 1.8em; font-weight: bold; color: #1b5e20;">3</div>
    <div style="color: #555; font-size: 0.85em;">ассиста</div>
  </div>
  <div style="background: #e8f5e9; border-radius: 8px; padding: 15px 10px; text-align: center;">
    <div style="font-size: 1.8em; font-weight: bold; color: #1b5e20;">3</div>
    <div style="color: #555; font-size: 0.85em;">жёлтых</div>
  </div>
</div>

<div style="border: 1px solid #c8e6c9; background: #fafcfa; border-radius: 10px; padding: 18px;">
  <div style="margin-bottom: 10px;"><strong style="color: #1b5e20;">Дата рождения:</strong> 22 октября 2008</div>
  <div style="margin-bottom: 10px;"><strong style="color: #1b5e20;">Статус:</strong> воспитанник «Академии футбола им. Ю.П. Сёмина»</div>
  <div><strong style="color: #1b5e20;">В команде:</strong> с зимы 2026 года</div>
</div>
