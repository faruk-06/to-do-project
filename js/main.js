

import { fetchTasks } from "./api.js";
import {
  showLoading,
  showError,
  showFormError,
  clearForm,
  renderTasks,
  onAdd,
  onToggle,
  onDelete,
} from "./ui.js";

let tasks = []; // lives in memory only

async function loadTasks() {
  showLoading();
  try {
    tasks = await fetchTasks();
    renderTasks(tasks);
  } catch (error) {
    console.error(error);
    showError("Could not load your tasks. Check your internet and refresh the page.");
  }
}

function addTask(rawTitle) {
  const title = rawTitle.trim();
  if (title === "") {
    showFormError("Please type a task title before adding.");
    return;
  }
  const nextId = tasks.length ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;
  tasks.push({ id: nextId, title: title, completed: false });
  clearForm();
  renderTasks(tasks);
}

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) task.completed = !task.completed;
  renderTasks(tasks);
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  renderTasks(tasks);
}

onAdd(addTask);
onToggle(toggleTask);
onDelete(deleteTask);
loadTasks();
