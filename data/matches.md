---
permalink: /data/matches.json
layout: null
---
[
{% assign played = site.matches | where: "status", "played" %}
{% for m in site.matches %}{
  "date": "{{ m.date | date: "%Y-%m-%d" }}",
  "season": "{{ m.season }}",
  "level": {{ m.level | jsonify }},
  "tournament": {{ m.tournament | jsonify }},
  "stage": {{ m.stage | jsonify }},
  "opponent": {{ m.opponent_id | jsonify }},
  "home": {{ m.home | default: false }},
  "gf": {{ m.goals_for | default: 0 }},
  "ga": {{ m.goals_against | default: 0 }},
  "status": "{{ m.status | default: "played" }}",
  "attendance": {{ m.attendance | default: "null" }},
  "rating": {{ m.rating | jsonify }},
  "best_player": {{ m.best_player | jsonify }},
  "url": {{ m.url | jsonify }},
  "lineup": {% if m.lineup %}{{ m.lineup | jsonify }}{% else %}[]{% endif %},
  "subs": {% if m.subs %}{{ m.subs | jsonify }}{% else %}[]{% endif %},
  "events": {% if m.events %}{{ m.events | jsonify }}{% else %}[]{% endif %}
}{% unless forloop.last %},{% endunless %}
{% endfor %}
]
