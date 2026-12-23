const form = document.querySelector('#contact-form');

if (form) {
  const statusLine = form.querySelector('[role="status"]');
  const fields = ['name', 'email', 'message'].map(name => form.elements.namedItem(name));
  form.addEventListener('input', event => {
    if (typeof event.target.setCustomValidity === 'function') {
      event.target.setCustomValidity('');
    }
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    for (const field of fields) {
      if (!field.value.trim()) {
        field.setCustomValidity('Please fill in this field.');
        field.reportValidity();
        return;
      }
    }
    if (!form.reportValidity()) return;
    const [name, email, message] = fields.map(field => field.value.trim());
    const subject = encodeURIComponent('Portfolio enquiry from ' + name);
    const body = encodeURIComponent(message + '\r\n\r\nName: ' + name + '\r\nEmail: ' + email);
    statusLine.textContent = 'Send the draft in your email app. If it did not open, use the personal email link and copy your message.';
    window.location.href = form.getAttribute('action') + '?subject=' + subject + '&body=' + body;
  });
}

const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('#menu');
if (toggle && menu) {
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('open', open);
  }
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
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
}
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
