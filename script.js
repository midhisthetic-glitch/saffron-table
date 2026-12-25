// Menu filter: DOM manipulation + event handling
const filterButtons = document.querySelectorAll('[data-filter]');
const dishes = document.querySelectorAll('[data-category]');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((b) => b.setAttribute('aria-pressed', b === button));
    dishes.forEach((dish) => {
      dish.classList.toggle('hidden', filter !== 'all' && dish.dataset.category !== filter);
    });
  });
});
// Contact form validation
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
const rules = {
  name: (v) => (v.length >= 2 ? '' : 'Enter your name (at least 2 characters).'),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Enter an email like name@example.com.'),
  message: (v) => (v.length >= 10 ? '' : 'Write at least 10 characters.'),
};
form.addEventListener('submit', (event) => {
  event.preventDefault();
  let valid = true;
  for (const [id, check] of Object.entries(rules)) {
    const field = document.getElementById(id);
    const error = check(field.value.trim());
    document.getElementById(`${id}-error`).textContent = error;
    field.setAttribute('aria-invalid', Boolean(error));
    if (error) valid = false;
  }
  status.textContent = valid ? 'Your message passed all checks. (Demo only: nothing is sent.)' : '';
  if (valid) form.reset();
});
document.getElementById('year').textContent = new Date().getFullYear();
