document.addEventListener('DOMContentLoaded', function () {
  const bouton = document.getElementById('menu-toggle');
  const menu = document.getElementById('menu');
  bouton.addEventListener('click', function () {
    menu.classList.toggle('ouvert');
  });
});