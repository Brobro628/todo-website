const input = document.getElementById("todo-input");
const button = document.getElementById("add-btn");
const list = document.getElementById("todo-list");

// Load saved todos
let todos = JSON.parse(localStorage.getItem("todos")) || [];
renderTodos();

button.addEventListener("click", () => {
  if (input.value === "") return;

  todos.push(input.value);
  input.value = "";

  saveTodos();
  renderTodos();
});

function renderTodos() {
  list.innerHTML = "";

  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.textContent = todo;

    // Click to delete
    li.addEventListener("click", () => {
      todos.splice(index, 1);
      saveTodos();
      renderTodos();
    });

    list.appendChild(li);
  });
}

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}
