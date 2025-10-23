// src/scripts.js
import {
  createTodoItem,
  updateStats,
  toggleCompleted,
  clearTodos,
  applyHideState,
  updateEmptyState,
} from "./lib/todo.js";

/**
 * Setur upp alla eventa fyrir todo-listann
 * @param {HTMLElement} todolist
 */
function initialize(todolist) {
  const form = todolist.querySelector(".form");
  if (!form) {
    console.error("form fannst ekki, hætti");
    return;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const input =
      todolist.querySelector("textarea") ||
      todolist.querySelector('input[type="text"]') ||
      todolist.querySelector("input");

    if (!input) {
      console.error("input/textarea fannst ekki");
      return;
    }

    const value = String(input.value ?? "").trim();
    if (value === "") {
      input.value = "";
      return;
    }

   
    createTodoItem(todolist, value);
    input.value = "";

    updateStats(todolist);
    applyHideState(todolist);
    updateEmptyState(todolist);
  });

  const hideButton = todolist.querySelector(".button__hide");
  if (hideButton) {
    hideButton.addEventListener("click", () => {
      toggleCompleted(todolist, hideButton);
      updateEmptyState(todolist);
    });
  }

  const clearButton = todolist.querySelector(".button__clear");
  if (clearButton) {
    clearButton.addEventListener("click", () => {
      const ok = confirm("Ertu viss um að þú viljir hreinsa lista?");
      if (!ok) return;

      clearTodos(todolist);
      updateStats(todolist);
      updateEmptyState(todolist);
    });
  }

  updateStats(todolist);
  applyHideState(todolist);
  updateEmptyState(todolist);
}

const todoList = document.querySelector(".todo-list");
if (todoList && todoList instanceof HTMLElement) {
  initialize(todoList);
} else {
  console.error("no todo list found");
}
