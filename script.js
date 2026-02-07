const input = document.getElementById("todo-input");
const button = document.getElementById("add-btn");
const list = document.getElementById("todo-list");
const daySelect = document.getElementById("day");

// Load todos from localStorage or create empty object
let todos = JSON.parse(localStorage.getItem("todos")) || {
  Monday: [], Tuesday: [], Wednesday: [], Thursday: [],
  Friday: [], Saturday: [], Sunday: []
};

// Render the tasks for the selected day
function renderTodos() {
  const day = daySelect.value;
  list.innerHTML = "";

  todos[day].forEach((todo, index) => {
    const li = document.createElement("li");
    li.textContent = todo;

    // Click to delete
    li.addEventListener("click", () => {
      todos[day].splice(index, 1);
      saveTodos();
      renderTodos();
    });

    list.appendChild(li);
  });
}

// Save to localStorage
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// Add task
button.addEventListener("click", () => {
  const task = input.value.trim();
  if (!task) return;

  const day = daySelect.value;
  todos[day].push(task);
  input.value = "";
  saveTodos();
  renderTodos();
});

// Update list when day changes
daySelect.addEventListener("change", renderTodos);

// Initial render
renderTodos();
