document.documentElement.classList.add('js');

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
const toast = document.querySelector('.toast');
let toastTimer;

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('show');
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2600);
}

menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

navigation.addEventListener('click', () => {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
});

document.querySelectorAll('.finder-tabs button').forEach((button) => {
  button.addEventListener('click', () => {
    const tabName = button.dataset.finderTab;

    document.querySelectorAll('.finder-tabs button').forEach((tab) => {
      const isActive = tab === button;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });

    document.querySelectorAll('.finder-panel').forEach((panel) => {
      const isActive = panel.dataset.finderPanel === tabName;
      panel.hidden = !isActive;
      panel.classList.toggle('active', isActive);
    });
  });
});

document.querySelectorAll('.product-info button').forEach((button) => {
  button.addEventListener('click', () => showToast('Букет добавлен в ваш выбор'));
});

document.querySelectorAll('.occasion-grid button').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.occasion-grid button').forEach((item) => item.removeAttribute('data-active'));
    button.setAttribute('data-active', 'true');
    showToast(`Повод: ${button.textContent.trim()}`);
  });
});

const budgetResult = document.querySelector('.budget-result');
const budgetResultImage = budgetResult?.querySelector('img');
const budgetResultTitle = budgetResult?.querySelector('h3');
const budgetResultPrice = budgetResult?.querySelector('span');
const budgetResultText = budgetResult?.querySelector('small');

document.querySelectorAll('.budget-grid button').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.budget-grid button').forEach((item) => item.classList.remove('active'));
    button.classList.add('active');

    const { budgetTitle, budgetPrice, budgetText, budgetImage } = button.dataset;

    if (budgetResultImage && budgetImage) {
      budgetResultImage.src = budgetImage;
      budgetResultImage.alt = `Рекомендованный букет: ${budgetTitle}`;
    }

    if (budgetResultTitle) budgetResultTitle.textContent = budgetTitle;
    if (budgetResultPrice) budgetResultPrice.textContent = budgetPrice;
    if (budgetResultText) budgetResultText.textContent = budgetText;

    showToast(`Бюджет: ${budgetPrice}`);
  });
});

const revealGroups = [
  { selector: '.hero-copy', direction: 'left', stagger: 0 },
  { selector: '.content > section', direction: 'up', stagger: 70 },
  { selector: '.product-card', direction: 'up', stagger: 75 },
  { selector: '.delivery-features > div', direction: 'right', stagger: 80 },
  { selector: '.subscription-points span', direction: 'up', stagger: 70 },
  { selector: '.gallery-grid img', direction: 'up', stagger: 55 },
  { selector: '.quick-order .order-copy, .quick-order .order-form', direction: 'up', stagger: 90 },
];

const revealTargets = new Set();

function prepareReveal(target, direction, delay) {
  if (revealTargets.has(target)) return;

  target.classList.add('reveal');
  if (direction !== 'up') target.classList.add(`reveal-${direction}`);
  target.style.setProperty('--reveal-delay', `${delay}ms`);
  if (target.matches('.product-card') && window.matchMedia('(max-width: 900px)').matches) target.classList.add('revealed');
  revealTargets.add(target);
}

revealGroups.forEach(({ selector, direction, stagger }) => {
  document.querySelectorAll(selector).forEach((target, index) => {
    prepareReveal(target, direction, Math.min(index * stagger, 360));
  });
});

if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
  revealTargets.forEach((target) => target.classList.add('revealed'));
} else {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -9% 0px', threshold: 0.12 });

  revealTargets.forEach((target) => revealObserver.observe(target));
}

document.querySelector('.video-button').addEventListener('click', () => {
  showToast('Видео о студии скоро появится');
});

document.querySelector('.order-form').addEventListener('submit', (event) => {
  event.preventDefault();
  showToast('Форма готова к подключению — данные пока не отправляются');
});

document.querySelectorAll('a[href="#"]').forEach((link) => {
  link.addEventListener('click', (event) => event.preventDefault());
});
