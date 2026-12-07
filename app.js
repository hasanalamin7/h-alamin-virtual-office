
/* AIVYRA — Virtual Office Frontend v0.4 */
(() => {
  'use strict';

  const sidebar = document.getElementById('sidebar');
  const menuBtn = document.getElementById('menuBtn');
  const toast = document.getElementById('toast');
  const assistantBtn = document.getElementById('assistantBtn');
  const newTaskBtn = document.getElementById('newTaskBtn');
  const taskList = document.querySelector('.task-list');

  const STORAGE_KEY = 'aivyra_virtual_office_tasks';

  let toastTimer;

  function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add('show');

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  }

  // MOBILE MENU
  if (menuBtn && sidebar) {
    menuBtn.setAttribute('aria-expanded', 'false');

    menuBtn.addEventListener('click', () => {
      const opened = sidebar.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(opened));
    });

    document.addEventListener('click', (event) => {
      if (
        sidebar.classList.contains('open') &&
        !sidebar.contains(event.target) &&
        !menuBtn.contains(event.target)
      ) {
        sidebar.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // NAVIGATION
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      document.querySelectorAll('.nav-link').forEach(item => {
        item.classList.remove('active');
      });

      link.classList.add('active');

      sidebar?.classList.remove('open');
      menuBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  // AI ASSISTANT
  assistantBtn?.addEventListener('click', () => {
    showToast('AIVYRA AI connection will be added later.');
  });

  // TASK STORAGE
  function loadTasks() {
    try {
      const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  }

  function saveTasks(tasks) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
      return true;
    } catch (error) {
      console.error(error);
      showToast('Task সংরক্ষণ করা যায়নি।');
      return false;
    }
  }

  // TASK CHECKBOX
  function createTaskElement(task) {
    const row = document.createElement('div');
    row.className = 'task-row';

    if (task.completed) {
      row.style.opacity = '0.65';
    }

    const check = document.createElement('button');
    check.type = 'button';
    check.setAttribute('aria-label', 'Toggle task completion');
    check.setAttribute('aria-pressed', String(Boolean(task.completed)));

    check.style.cssText = `
      width: 22px !important;
      height: 22px !important;
      min-width: 22px !important;
      padding: 0 !important;
      margin: 0 !important;
      border: 2px solid ${task.completed ? '#36d9ef' : '#91a4c1'} !important;
      border-radius: 5px !important;
      background: ${task.completed ? '#168b70' : '#111b30'} !important;
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      flex-shrink: 0 !important;
      color: white !important;
      font-size: 17px !important;
      font-weight: 900 !important;
      line-height: 1 !important;
      cursor: pointer !important;
      box-shadow: none !important;
    `;

    const tick = document.createElement('span');
    tick.textContent = task.completed ? '✓' : '';
    tick.style.cssText = `
      display: block !important;
      color: #ffffff !important;
      font-size: 17px !important;
      font-weight: 900 !important;
      line-height: 1 !important;
      visibility: visible !important;
    `;

    check.appendChild(tick);

    check.addEventListener('click', () => {
      const tasks = loadTasks();
      const target = tasks.find(item => item.id === task.id);

      if (!target) return;

      target.completed = !target.completed;

      if (saveTasks(tasks)) {
        renderTasks();
        showToast(target.completed ? 'Task completed!' : 'Task reopened.');
      }
    });

    // TASK DETAILS
    const details = document.createElement('div');

    const title = document.createElement('b');
    title.textContent = task.title;

    if (task.completed) {
      title.style.textDecoration = 'line-through';
    }

    const meta = document.createElement('small');
    meta.textContent = 'AIVYRA Workspace · Local task';

    details.append(title, meta);

    // STATUS
    const status = document.createElement('span');
    status.className = task.completed
      ? 'task-status progress'
      : 'task-status planned';

    status.textContent = task.completed ? 'Completed' : 'Planned';

    // DELETE
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = '×';
    remove.setAttribute('aria-label', 'Delete task');

    remove.style.cssText = `
      background: transparent;
      border: none;
      color: #e58cba;
      font-size: 20px;
      padding: 3px 7px;
      cursor: pointer;
    `;

    remove.addEventListener('click', () => {
      if (!confirm('এই Task মুছে ফেলতে চাস?')) return;

      const tasks = loadTasks().filter(item => item.id !== task.id);

      if (saveTasks(tasks)) {
        renderTasks();
        showToast('Task deleted.');
      }
    });

    row.append(check, details, status, remove);

    return row;
  }

  // RENDER TASKS
  function renderTasks() {
    if (!taskList) return;

    taskList.querySelectorAll('[data-user-task="true"]').forEach(item => {
      item.remove();
    });

    loadTasks().forEach(task => {
      const element = createTaskElement(task);
      element.dataset.userTask = 'true';
      taskList.append(element);
    });
  }

  // ADD TASK
  newTaskBtn?.addEventListener('click', () => {
    const taskName = prompt('নতুন কাজের নাম লিখ:');

    if (!taskName || !taskName.trim()) return;

    const tasks = loadTasks();

    tasks.unshift({
      id: Date.now().toString(),
      title: taskName.trim(),
      completed: false
    });

    if (saveTasks(tasks)) {
      renderTasks();
      showToast('নতুন Task সংরক্ষিত হয়েছে।');
    }
  });

  // START
  renderTasks();

  console.info('AIVYRA Virtual Office v0.4 loaded.');

})();
