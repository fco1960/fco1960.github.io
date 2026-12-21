---
layout: single
title: "Максим Фатеев"
permalink: /players/fateev/
birthdate: 2008-10-22
---

<link href="https://fonts.googleapis.com/css2?family=Russo+One&display=swap" rel="stylesheet">

<style>
  .page__title { display: none; }
  .fco-hero {
    width: 100vw;
    margin-left: calc(-50vw + 50%);
    margin-bottom: 40px;
    padding: 55px 8vw;
    color: #fff;
    font-family: 'Russo One', 'Anton', 'Impact', sans-serif;
    background:
      radial-gradient(circle at 82% 25%, rgba(0,0,0,0.40) 0%, rgba(0,0,0,0) 28%),
      radial-gradient(circle at 60% 90%, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0) 22%),
      linear-gradient(100deg, #0f3d16 0%, #1b5e20 45%, #2e7d32 80%, #388e3c 100%);
  }
  .fco-num { font-size: 3.6em; line-height: 1; }
  .fco-first { font-size: 1.5em; line-height: 1.15; text-transform: uppercase; letter-spacing: 2px; }
  .fco-last { font-size: 2.7em; line-height: 1.05; text-transform: uppercase; letter-spacing: 1px; }
  .fco-sub { font-family: sans-serif; font-size: 0.95em; opacity: 0.85; margin-top: 12px; }
  .fco-age { font-family: sans-serif; font-size: 0.95em; opacity: 0.85; margin-top: auto; }
  .fco-photo {
    width: 180px; height: 180px; border-radius: 50%;
    background: rgba(255,255,255,0.15);
    display: flex; align-items: center; justify-content: center;
    font-size: 2.8em; flex-shrink: 0;
    border: 3px solid rgba(255,255,255,0.4);
  }
  .fco-label { font-size: 0.75em; letter-spacing: 2px; text-transform: uppercase; color: #777; margin-bottom: 4px; }
  .fco-value { font-size: 1.15em; font-weight: bold; color: #222; }
</style>

{% assign bd = page.birthdate | date: "%s" | plus: 0 %}
{% assign now = site.time | date: "%s" | plus: 0 %}
{% assign age = now | minus: bd | divided_by: 31557600 %}

<div class="fco-hero">
  <div style="display: flex; align-items: center; gap: 30px; min-height: 180px;">
    <div class="fco-num">17</div>
    <div style="flex: 1; display: flex; flex-direction: column;">
      <div class="fco-first">Максим</div>
      <div class="fco-last">Фатеев</div>
    </div>
    <div class="fco-photo">17</div>
  </div>
  <div class="fco-sub">Нападающий</div>
  <div class="fco-age">{{ age }} лет</div>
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

<div style="border: 1px solid #c8e6c9; background: #fafcfa; border-radius: 10px; padding: 22px;">
  <div style="display: flex; gap: 50px; flex-wrap: wrap;">
    <div>
      <div class="fco-label">Дата рождения</div>
      <div class="fco-value">22.10.2008</div>
    </div>
    <div>
      <div class="fco-label">Вес</div>
      <div class="fco-value">75 кг</div>
    </div>
    <div>
      <div class="fco-label">Рост</div>
      <div class="fco-value">182 см</div>
    </div>
  </div>
  <div style="margin-top: 15px;"><strong style="color: #1b5e20;">Статус:</strong> воспитанник «Академии футбола им. Ю.П. Сёмина» · в команде с зимы 2026 года</div>
</div>
