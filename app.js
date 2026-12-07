
/* AIVYRA — Virtual Office Frontend v0.3 */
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

  // TOAST NOTIFICATION
  function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add('show');

    window.clearTimeout(toastTimer);

    toastTimer = window.setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  }

  // MOBILE SIDEBAR
  if (menuBtn && sidebar) {
    menuBtn.setAttribute('aria-expanded', 'false');

    menuBtn.addEventListener('click', () => {
      const isOpen = sidebar.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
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
  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      document.querySelectorAll('.nav-link').forEach((item) => {
        item.classList.remove('active');
      });

      link.classList.add('active');

      if (sidebar) sidebar.classList.remove('open');
      if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // AI ASSISTANT
  if (assistantBtn) {
    assistantBtn.addEventListener('click', () => {
      showToast('AIVYRA AI connection will be added in a later phase.');
    });
  }

  // LOAD TASKS
  function loadTasks() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error('Could not load tasks:', error);
      return [];
    }
  }

  // SAVE TASKS
  function saveTasks(tasks) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
      return true;
    } catch (error) {
      console.error('Could not save tasks:', error);
      showToast('Task সংরক্ষণ করা যায়নি।');
      return false;
    }
  }

  // CREATE TASK
  function createTaskElement(task) {
    const row = document.createElement('div');
    row.className = 'task-row';

    if (task.completed) {
      row.style.opacity = '0.65';
    }

    // CHECKBOX WITH TICK MARK
    const check = document.createElement('button');

    check.type = 'button';
    check.className = 'task-check';

    check.setAttribute('aria-label', 'Toggle task completion');
    check.setAttribute('aria-pressed', String(Boolean(task.completed)));

    check.style.cssText = `
      width: 19px;
      height: 19px;
      min-width: 19px;
      border: 1.5px solid var(--cyan);
      border-radius: 5px;
      flex-shrink: 0;
      display: grid;
      place-items: center;
      padding: 0;
      font-size: 14px;
      font-weight: 900;
      line-height: 1;
      cursor: pointer;
      transition: .2s;
      background: ${task.completed ? 'var(--green)' : 'transparent'};
      color: #ffffff;
    `;

    // SHOW WHITE TICK WHEN COMPLETED
    check.textContent = task.completed ? '✓' : '';

    check.addEventListener('click', () => {
      const tasks = loadTasks();
      const target = tasks.find(item => item.id === task.id);

      if (!target) return;

      target.completed = !target.completed;

      if (saveTasks(tasks)) {
        renderTasks();

        showToast(
          target.completed
            ? 'আলহামদুলিল্লাহ! Task completed.'
            : 'Task reopened.'
        );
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

    // TASK STATUS
    const status = document.createElement('span');

    status.className = task.completed
      ? 'task-status progress'
      : 'task-status planned';

    status.textContent = task.completed
      ? 'Completed'
      : 'Planned';

    // DELETE BUTTON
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
      const confirmed = window.confirm('এই Task মুছে ফেলতে চাস?');

      if (!confirmed) return;

      const tasks = loadTasks().filter(
        item => item.id !== task.id
      );

      if (saveTasks(tasks)) {
        renderTasks();
        showToast('Task deleted.');
      }
    });

    row.append(check, details, status, remove);

    return row;
  }

  // DISPLAY TASKS
  function renderTasks() {
    if (!taskList) return;

    taskList.querySelectorAll('[data-user-task="true"]').forEach(item => {
      item.remove();
    });

    const tasks = loadTasks();

    tasks.forEach(task => {
      const element = createTaskElement(task);

      element.dataset.userTask = 'true';

      taskList.append(element);
    });
  }

  // ADD NEW TASK
  if (newTaskBtn && taskList) {
    newTaskBtn.addEventListener('click', () => {
      const taskName = window.prompt('নতুন কাজের নাম লিখ:');

      if (!taskName || !taskName.trim()) return;

      const tasks = loadTasks();

      const newTask = {
        id: Date.now().toString(),
        title: taskName.trim(),
        completed: false
      };

      tasks.unshift(newTask);

      if (saveTasks(tasks)) {
        renderTasks();
        showToast('নতুন Task সংরক্ষিত হয়েছে।');
      }
    });
  }

  // INITIALIZE
  renderTasks();

  console.info('AIVYRA Virtual Office v0.3 loaded.');
  console.info('Live AI and database services are not connected yet.');

})();
