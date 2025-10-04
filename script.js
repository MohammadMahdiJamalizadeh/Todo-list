const input = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("task-list");

// Load tasks on startup
window.addEventListener("load", loadTasks);

addBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (!text) {
    alert("لطفاً یک کار بنویسید!");
    return;
  }
  addTask(text);
  input.value = "";
  saveTasks();
});

function addTask(text, done = false) {
  const li = document.createElement("li");

  li.innerHTML = `
    <label>
      <input type="checkbox" ${done ? "checked" : ""}>
      <span>${text}</span>
    </label>
    <span class="delete">حذف</span>
  `;

  const checkbox = li.querySelector("input");
  const span = li.querySelector("span");
  const deleteBtn = li.querySelector(".delete");

  if (done) li.classList.add("completed");

  checkbox.addEventListener("change", () => {
    li.classList.toggle("completed", checkbox.checked);
    saveTasks();
  });

  // Double-click to edit
  span.addEventListener("dblclick", () => editTask(span, checkbox, li));

  deleteBtn.addEventListener("click", () => {
    if (confirm("آیا مطمئن هستید که می‌خواهید این کار را حذف کنید؟")) {
      li.remove();
      saveTasks();
    }
  });

  list.appendChild(li);
}

function editTask(span, checkbox, li) {
  const newText = prompt("ویرایش کار:", span.textContent);
  if (newText !== null && newText.trim() !== "") {
    span.textContent = newText.trim();
    checkbox.checked = false;
    li.classList.remove("completed");
    saveTasks();
  }
}

function saveTasks() {
  const tasks = [];
  list.querySelectorAll("li").forEach(li => {
    const checkbox = li.querySelector("input");
    const span = li.querySelector("span");
    tasks.push({
      text: span.textContent,
      done: checkbox.checked
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const saved = JSON.parse(localStorage.getItem("tasks") || "[]");
  saved.forEach(task => addTask(task.text, task.done));
}
