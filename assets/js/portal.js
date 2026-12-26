/* Данные главной ОНТВФ: Match Centre и мобильная навигация. */
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-ontvf-menu]').forEach(function (button) {
    var nav = document.getElementById(button.getAttribute('aria-controls'));
    if (!nav) return;
    button.addEventListener('click', function () {
      var expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('is-open', !expanded);
    });
  });

  var target = document.getElementById('ontvf-last-match');
  if (!target) return;
  fetch('/data/matches.json')
    .then(function (response) { if (!response.ok) throw new Error('Не удалось загрузить матчи'); return response.json(); })
    .then(function (matches) {
      var played = (matches || []).filter(function (m) {
        return m.status === 'played' && Number.isFinite(Number(m.gf)) && Number.isFinite(Number(m.ga));
      }).sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
      var m = played[0];
      if (!m) { target.innerHTML = '<div class="ontvf-loading">В архиве пока нет завершённых матчей с результатом.</div>'; return; }

      var club = '<div class="ontvf-match-team"><img src="/FC_Orel_Logo.svg" alt="ФК Орёл"><span>ФК «Орёл»</span></div>';
      var opponentName = String(m.opponent || 'Соперник');
      var initials = opponentName.replace(/[«»"']/g, '').split(/[\s-]+/).filter(Boolean).slice(0, 2).map(function (s) { return s.charAt(0).toUpperCase(); }).join('');
      var opponent = '<div class="ontvf-match-team"><span class="ontvf-opponent-mark" aria-hidden="true">' + initials + '</span><span>' + escapeHtml(opponentName) + '</span></div>';
      var score = m.home ? Number(m.gf) + ' : ' + Number(m.ga) : Number(m.ga) + ' : ' + Number(m.gf);
      var main = m.home ? club + '<div class="ontvf-match-score">' + score + '</div>' + opponent : opponent + '<div class="ontvf-match-score">' + score + '</div>' + club;
      var date = formatDate(m.date);
      var venue = m.home ? 'Дома' : 'В гостях';
      var url = m.url || '/matches/';
      target.innerHTML =
        '<div class="ontvf-match-top"><span>' + escapeHtml(m.tournament || 'Матч') + '</span><span>' + escapeHtml(m.stage || '') + '</span></div>' +
        '<div class="ontvf-match-main">' + main + '</div>' +
        '<div class="ontvf-match-foot"><span>' + date + ' · ' + venue + '</span><a class="ontvf-match-open" href="' + url + '">Протокол матча ↗</a></div>';
    })
    .catch(function () {
      target.innerHTML = '<div class="ontvf-loading">Не удалось загрузить матч. Открой архив матчей.</div>';
    });

  function formatDate(value) {
    var parts = String(value || '').split('-');
    return parts.length === 3 ? parts[2] + '.' + parts[1] + '.' + parts[0] : '';
  }
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]);
    });
  }
});
