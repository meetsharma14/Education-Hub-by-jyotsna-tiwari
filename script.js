const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
toggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

document.querySelector('#year').textContent = new Date().getFullYear();

document.querySelector('#enquiry-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = data.get('name').trim();
  const phone = data.get('phone').trim();
  const course = data.get('course');
  const format = data.get('format');
  const body = `Hello, my name is ${name}. I am interested in ${course}. My preferred learning format is ${format}. Please contact me at ${phone}.`;
  const message = document.querySelector('.form-message');
  const whatsapp = event.currentTarget.dataset.whatsapp;
  if (whatsapp) {
    message.textContent = 'Opening WhatsApp with your enquiry. Review it there and tap Send.';
    window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(body)}`, '_blank', 'noopener,noreferrer');
  } else {
    message.textContent = 'Please contact us by phone or email to send your enquiry.';
  }
});