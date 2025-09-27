// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// Save tasks
const saveTasks = () => localStorage.setItem('tasks', JSON.stringify(tasks));

// Create a button
const btn = (text, className, fn) => Object.assign(document.createElement('button'), { textContent: text, className, onclick: fn });

// Render tasks
const renderTasks = () => {
  taskList.innerHTML = '';
  tasks.forEach((t, i) => {
    const li = document.createElement('li');
    const span = Object.assign(document.createElement('span'), { textContent: t.text, className: 'task-text' });
    if (t.done) span.classList.add('done');

    const btnDiv = document.createElement('div');
    btnDiv.className = 'buttons';
    btnDiv.append(
      btn('Complete', 'completeBtn', () => { t.done = true; saveTasks(); renderTasks(); }),
      btn('Undo', 'undoBtn', () => { t.done = false; saveTasks(); renderTasks(); }),
      btn('Delete', 'deleteBtn', () => { tasks.splice(i, 1); saveTasks(); renderTasks(); })
    );

    li.append(span, btnDiv);
    taskList.appendChild(li);
  });
};

// Add new task
const addTask = () => {
  const text = taskInput.value.trim();
  if (!text) return;
  tasks.push({ text, done: false });
  taskInput.value = '';
  saveTasks();
  renderTasks();
};

addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', e => e.key === 'Enter' && addTask());

// Initial render
renderTasks();
