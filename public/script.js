const input = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("task-list");

window.addEventListener("load", loadTasks);

addBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (!text) {
    alert("لطفاً یک کار بنویسید!");
    return;
  }
  addTask(text);
  input.value = "";
});

async function loadTasks() {
  const res = await fetch('/api/todos');
  const todos = await res.json();
  list.innerHTML = '';
  todos.forEach(t => addTask(t.text, t.done, t.id));
}

async function addTask(text, done = false, id = null) {
  if (!id) {
    const res = await fetch('/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    });
    const todo = await res.json();
    id = todo.id;
    done = todo.done;
  }

  const li = document.createElement("li");
  li.dataset.id = id;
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

  checkbox.addEventListener("change", async () => {
    await fetch(`/api/todos/${id}`, { method: 'PUT' });
    li.classList.toggle("completed", checkbox.checked);
  });

  span.addEventListener("dblclick", async () => {
    const newText = prompt("ویرایش کار:", span.textContent);
    if (newText !== null && newText.trim() !== "") {
      span.textContent = newText.trim();
      // Optional: update backend (not implemented in basic version)
    }
  });

  deleteBtn.addEventListener("click", async () => {
    if (confirm("آیا مطمئن هستید که می‌خواهید این کار را حذف کنید؟")) {
      await fetch(`/api/todos/${id}`, { method: 'DELETE' });
      li.remove();
    }
  });

  list.appendChild(li);
}
