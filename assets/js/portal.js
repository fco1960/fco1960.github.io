/* Минимальные интерактивные элементы прототипа ОНТВФ. */
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-ontvf-menu]').forEach(function (button) {
    var nav = document.querySelector(button.getAttribute('aria-controls'));
    if (!nav) return;
    button.addEventListener('click', function () {
      var expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('is-open', !expanded);
    });
  });
});