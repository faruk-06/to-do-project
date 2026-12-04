// ui.js - builds and updates the HTML. Nothing else.

const list = document.getElementById("task-list");
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const formMessage = document.getElementById("form-message");
const statusEl = document.getElementById("status");
const countEl = document.getElementById("count");

export function showLoading() {
  statusEl.textContent = "Loading tasks...";
  statusEl.className = "status";
  list.innerHTML = "";
  countEl.textContent = "";
}

export function showError(message) {
  statusEl.textContent = message;
  statusEl.className = "status status-error";
  list.innerHTML = "";
  countEl.textContent = "";
}

export function showFormError(message) {
  formMessage.textContent = message;
}

export function clearForm() {
  input.value = "";
  formMessage.textContent = "";
  input.focus();
}

// Redraws the whole list from the data every time.
export function renderTasks(tasks) {
  list.innerHTML = "";

  if (tasks.length === 0) {
    statusEl.textContent = "No tasks yet. Add your first one above.";
    statusEl.className = "status";
    countEl.textContent = "";
    return;
  }

  statusEl.textContent = "";

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = "task" + (task.completed ? " done" : "");
    li.dataset.id = task.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.className = "toggle";
    checkbox.setAttribute("aria-label", "Mark complete: " + task.title);

    const title = document.createElement("span");
    title.className = "title";
    title.textContent = task.title;

    const del = document.createElement("button");
    del.type = "button";
    del.className = "delete";
    del.textContent = "Delete";

    li.append(checkbox, title, del);
    list.appendChild(li);
  });

  const doneCount = tasks.filter((t) => t.completed).length;
  countEl.textContent = doneCount + " of " + tasks.length + " completed";
}

// Event hooks: ui.js catches the events, main.js decides what to do.
export function onAdd(handler) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    handler(input.value);
  });
}

export function onToggle(handler) {
  list.addEventListener("change", (event) => {
    if (event.target.classList.contains("toggle")) {
      handler(Number(event.target.closest("li").dataset.id));
    }
  });
}

export function onDelete(handler) {
  list.addEventListener("click", (event) => {
    if (event.target.classList.contains("delete")) {
      handler(Number(event.target.closest("li").dataset.id));
    }
  });
}
