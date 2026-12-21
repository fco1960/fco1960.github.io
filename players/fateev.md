---
layout: single
title: "Максим Фатеев"
permalink: /players/fateev/
birthdate: 2004-03-21
---

{% assign bd = page.birthdate | date: "%s" | plus: 0 %}
{% assign now = site.time | date: "%s" | plus: 0 %}
{% assign age = now | minus: bd | divided_by: 31557600 %}

<div style="display: flex; align-items: center; gap: 25px; background: #1b5e20; color: #fff; padding: 25px; border-radius: 10px; margin-bottom: 20px;">
  <div style="flex: 1;">
    <div style="font-size: 3em; font-weight: bold;">#17</div>
    <div style="font-size: 1.5em; font-weight: bold; margin-top: 5px;">Максим Фатеев</div>
    <div style="font-size: 1em; opacity: 0.9;">Нападающий</div>
    <div style="font-size: 0.95em; opacity: 0.9; margin-top: 5px;">Возраст: {{ age }}</div>
  </div>
  <div style="width: 140px; height: 140px; border-radius: 50%; background: rgba(255,255,255,0.15); display: flex; align-items: center; justify-content: center; font-size: 2.5em; font-weight: bold; flex-shrink: 0;">17</div>
</div>

<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(110px, 1fr)); gap: 15px; margin-bottom: 20px;">
  <div style="background: #e8f5e9; border-radius: 8px; padding: 15px 10px; text-align: center;">
    <div style="font-size: 1.8em; font-weight: bold; color: #1b5e20;">29</div>
    <div style="color: #555; font-size: 0.85em;">матчей</div>
  </div>
  <div style="background: #e8f5e9; border-radius: 8px; padding: 15px 10px; text-align: center;">
    <div style="font-size: 1.8em; font-weight: bold; color: #1b5e20;">1</div>
    <div style="color: #555; font-size: 0.85em;">гол</div>
  </div>
  <div style="background: #e8f5e9; border-radius: 8px; padding: 15px 10px; text-align: center;">
    <div style="font-size: 1.8em; font-weight: bold; color: #1b5e20;">0</div>
    <div style="color: #555; font-size: 0.85em;">ассистов</div>
  </div>
  <div style="background: #e8f5e9; border-radius: 8px; padding: 15px 10px; text-align: center;">
    <div style="font-size: 1.8em; font-weight: bold; color: #1b5e20;">0</div>
    <div style="color: #555; font-size: 0.85em;">жёлтых</div>
  </div>
</div>

<div style="border: 1px solid #c8e6c9; background: #fafcfa; border-radius: 10px; padding: 18px;">
  <div style="margin-bottom: 10px;"><strong style="color: #1b5e20;">Дата рождения:</strong> 21 марта 2004</div>
  <div style="margin-bottom: 10px;"><strong style="color: #1b5e20;">Академия:</strong> воспитанник «Академии футбола им. Ю.П. Сёмина»</div>
  <div style="margin-bottom: 10px;"><strong style="color: #1b5e20;">В команде с:</strong> зима 2026 года</div>
  <div><strong style="color: #1b5e20;">Сильные стороны:</strong> скорость, игра в отборе, удар с левой</div>
</div>
