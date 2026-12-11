const toggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');
toggle.addEventListener('click', () => {
  const open = mobileNav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mobileNav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false');
}));

document.querySelectorAll('.moods button').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.moods button').forEach(item => item.classList.remove('selected'));
  button.classList.add('selected');
}));

document.querySelector('#signup-form').addEventListener('submit', event => {
  event.preventDefault();
  const email = document.querySelector('#email');
  const message = document.querySelector('.form-message');
  message.textContent = `Спасибо! Адрес ${email.value} введён. Подключение рассылки появится после настройки сервиса.`;
  email.value = '';
});
