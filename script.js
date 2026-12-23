const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('#menu');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open', open);
}
toggle.onclick = () => setMenu(!menu.classList.contains('open'));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('.navbar')) setMenu(false);
});
document.documentElement.classList.add('js');
document.querySelector('#year').textContent = new Date().getFullYear();
const form = document.querySelector('form');
const statusLine = form.querySelector('[role=status]');
form.oninput = event => event.target.setCustomValidity('');
form.onsubmit = event => {
  event.preventDefault();
  const fields = [form.elements.name, form.elements.email, form.elements.message];
  for (const field of fields) {
    if (!field.value.trim()) {
      field.setCustomValidity('Please enter more than spaces.');
      field.reportValidity();
      return;
    }
  }
  const [name, email, message] = fields.map(field => field.value.trim());
  statusLine.textContent = 'Send the draft in your email app. If it didn’t open, copy your message and email manideepthummapudi@gmail.com directly.';
  location.href = 'mailto:manideepthummapudi@gmail.com?subject=' +
    encodeURIComponent('Portfolio enquiry from ' + name) + '&body=' +
    encodeURIComponent(message + '\n\n' + name + '\n' + email);
};
form.hidden = false;
