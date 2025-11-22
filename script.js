document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('todoForm');
  const input = document.getElementById('taskInput');
  const list = document.getElementById('taskList');

  // Load tasks from localStorage on page load
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

  function renderTasks() {
    list.innerHTML = '';
    tasks.forEach((task, index) => {
      const li = document.createElement('li');
      li.textContent = task.text;

      if (task.completed) {
        li.classList.add('completed');
      }

      const deleteBtn = document.createElement('button');
      deleteBtn.textContent = 'Delete';
      deleteBtn.className = 'delete-btn';
      deleteBtn.onclick = () => deleteTask(index);

      li.appendChild(deleteBtn);
      li.onclick = () => toggleComplete(index);

      list.appendChild(li);
    });
  }

  function addTask(e) {
    e.preventDefault();
    const text = input.value.trim();
    if (text === '') return;

    tasks.push({ text, completed: false });
    saveTasks();
    renderTasks();
    input.value = '';
  }

  function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
  }

  function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
  }

  function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }

  form.addEventListener('submit', addTask);
  renderTasks(); // Initial render
});