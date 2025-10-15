const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const prioritySelect = document.getElementById("prioritySelect");
const deadlineInput = document.getElementById("deadlineInput");
const filterButtons = document.querySelectorAll(".filters button");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

renderTasks();

addBtn.addEventListener("click", addTask);
filterButtons.forEach(btn => btn.addEventListener("click", filterTasks));

function addTask() {
  const text = taskInput.value.trim();
  const priority = prioritySelect.value;
  const deadline = deadlineInput.value;

  if (text === "") return alert("Entre une tâche avant d'ajouter !");

  const newTask = {
    text,
    priority,
    deadline,
    completed: false,
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();
  taskInput.value = "";
  deadlineInput.value = "";
}

function renderTasks(filter = "all") {
  taskList.innerHTML = "";

  let filteredTasks = tasks;
  if (filter === "terminee") filteredTasks = tasks.filter(t => t.completed);
  if (filter === "enCours") filteredTasks = tasks.filter(t => !t.completed);
  if (filter === "haute") filteredTasks = tasks.filter(t => t.priority === "haute");

  filteredTasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.classList.add(`priority-${task.priority}`);
    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
      <div>
        <strong>${task.text}</strong>
        <div class="deadline">${task.deadline ? "⏰ " + task.deadline : ""}</div>
      </div>
      <div>
        <button onclick="toggleTask(${index})">✔️</button>
        <button onclick="editTask(${index})">✏️</button>
        <button onclick="deleteTask(${index})">🗑️</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  if (confirm("Supprimer cette tâche ?")) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
  }
}

function editTask(index) {
  const newText = prompt("Modifier la tâche :", tasks[index].text);
  if (newText !== null && newText.trim() !== "") {
    tasks[index].text = newText;
    saveTasks();
    renderTasks();
  }
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function filterTasks(e) {
  const filter = e.target.getAttribute("data-filter");
  document.querySelector(".filters .active").classList.remove("active");
  e.target.classList.add("active");
  renderTasks(filter);
}
