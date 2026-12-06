
/* H ALAMIN VIRTUAL OFFICE — Frontend interactions v0.1 */
(() => {
  'use strict';

  const sidebar = document.getElementById('sidebar');
  const menuBtn = document.getElementById('menuBtn');
  const toast = document.getElementById('toast');
  const assistantBtn = document.getElementById('assistantBtn');
  const newTaskBtn = document.getElementById('newTaskBtn');
  let toastTimer;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2800);
  }

  if (menuBtn && sidebar) {
    menuBtn.addEventListener('click', () => {
      const isOpen = sidebar.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      document.querySelectorAll('.nav-link').forEach((item) => item.classList.remove('active'));
      link.classList.add('active');
      if (sidebar) sidebar.classList.remove('open');
      if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  if (assistantBtn) {
    assistantBtn.addEventListener('click', () => {
      showToast('AI Assistant সংযোগ পরবর্তী ধাপে যুক্ত হবে।');
    });
  }

  if (newTaskBtn) {
    newTaskBtn.addEventListener('click', () => {
      const taskName = window.prompt('নতুন কাজের নাম লিখ:');
      if (!taskName || !taskName.trim()) return;

      const list = document.querySelector('.task-list');
      if (!list) return;

      const row = document.createElement('div');
      row.className = 'task-row';

      const check = document.createElement('span');
      check.className = 'task-check';
      check.setAttribute('aria-hidden', 'true');

      const details = document.createElement('div');
      const title = document.createElement('b');
      title.textContent = taskName.trim();
      const meta = document.createElement('small');
      meta.textContent = 'নতুন কাজ · এই সেশনের তালিকা';
      details.append(title, meta);

      const status = document.createElement('span');
      status.className = 'task-status planned';
      status.textContent = 'Planned';

      row.append(check, details, status);
      list.prepend(row);
      showToast('নতুন কাজ যোগ হয়েছে।');
    });
  }

  // Keep the prototype honest: this frontend has no live database or AI connection yet.
  console.info('H ALAMIN VIRTUAL OFFICE v0.1 loaded. Live services are not connected.');
})();
