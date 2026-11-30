(function () {
  var up = document.getElementById('up');
  if (up) {
    var t = function () { up.classList.toggle('show', window.scrollY > 400); };
    window.addEventListener('scroll', t, { passive: true });
    t();
    up.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }

  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open);
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', false);
      }
    });
  }

  var addr = document.querySelector('.addr');
  if (addr) {
    addr.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('a')) return;
      addr.classList.toggle('show');
    });
    document.addEventListener('click', function (e) {
      if (!addr.contains(e.target)) addr.classList.remove('show');
    });
  }

  var form = document.getElementById('form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = document.getElementById('msg');
      if (!form.checkValidity() || !form.name.value.trim() || !form.phone.value.trim()) {
        msg.textContent = 'Заполните обязательные поля и дайте согласие.';
        return;
      }
      msg.textContent = 'Спасибо! Мы скоро перезвоним.';
      form.reset();
    });
  }
})();
