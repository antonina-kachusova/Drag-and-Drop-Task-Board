let dragged = null;
const places = document.querySelectorAll('.place');
const form = document.getElementById('taskForm');
const input = document.getElementById('taskInput');

// Load saved tasks
document.addEventListener('DOMContentLoaded', loadTasksFromStorage);

form.addEventListener('submit', e => {
  e.preventDefault();
  if (input.value.trim()) {
    createTask(input.value.trim(), 'start');
    input.value = '';
    saveTasksToStorage();
  }
});

function createTask(text, column) {
  const item = document.createElement('div');
  item.classList.add('item');
  item.setAttribute('draggable', 'true');
  item.textContent = text;

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '✖';
  deleteBtn.classList.add('delete-btn');
  deleteBtn.onclick = () => {
    item.remove();
    saveTasksToStorage();
  };

  item.appendChild(deleteBtn);

  item.addEventListener('dragstart', () => {
    dragged = item;
    setTimeout(() => item.classList.add('hold'), 0);
  });
  item.addEventListener('dragend', () => {
    dragged = null;
    item.classList.remove('hold');
  });

  document.querySelector(`.place[data-column="${column}"]`).appendChild(item);
}

places.forEach(place => {
  place.addEventListener('dragover', e => {
    e.preventDefault();
    place.classList.add('hovered');
  });
  place.addEventListener('dragleave', () => {
    place.classList.remove('hovered');
  });
  place.addEventListener('drop', () => {
    place.classList.remove('hovered');
    if (dragged) {
      place.appendChild(dragged);
      saveTasksToStorage();
    }
  });
});

function saveTasksToStorage() {
  const data = {};
  places.forEach(place => {
    const column = place.getAttribute('data-column');
    const tasks = Array.from(place.querySelectorAll('.item')).map(item =>
      item.childNodes[0].nodeValue.trim()
    );
    data[column] = tasks;
  });
  localStorage.setItem('dragTasks', JSON.stringify(data));
}

function loadTasksFromStorage() {
  const saved = JSON.parse(localStorage.getItem('dragTasks')) || {};
  for (const column in saved) {
    saved[column].forEach(text => createTask(text, column));
  }
}