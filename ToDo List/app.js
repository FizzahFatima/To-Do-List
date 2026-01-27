const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Load tasks when page loads
document.addEventListener("DOMContentLoaded", loadTasks);

// Add task button click
addBtn.addEventListener("click", addTask);

// Add new task
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    saveTask(task);
    renderTask(task);
    taskInput.value = "";
}

// Render task on UI
function renderTask(task) {
    const li = document.createElement("li");
    li.dataset.id = task.id;

    if (task.completed) {
        li.classList.add("completed");
    }

    li.innerHTML = `
        <div class="task-left">
            <input type="checkbox" ${task.completed ? "checked" : ""}>
            <span>${task.text}</span>
        </div>
        <div class="actions">
            <button class="edit">Edit</button>
            <button class="delete">Delete</button>
        </div>
    `;

    const checkbox = li.querySelector("input[type='checkbox']");
    checkbox.addEventListener("change", () => toggleComplete(task.id));

    li.querySelector(".edit").addEventListener("click", () => editTask(task.id));
    li.querySelector(".delete").addEventListener("click", () => deleteTask(task.id));

    taskList.appendChild(li);
}

// Toggle task completion
function toggleComplete(id) {
    const tasks = getTasks();
    const task = tasks.find(task => task.id === id);

    const li = document.querySelector(`li[data-id='${id}']`);
    const checkbox = li.querySelector("input[type='checkbox']");

    task.completed = checkbox.checked;

    localStorage.setItem("tasks", JSON.stringify(tasks));
    li.classList.toggle("completed", task.completed);
}

// Save task to LocalStorage
function saveTask(task) {
    const tasks = getTasks();
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Get tasks from LocalStorage
function getTasks() {
    return localStorage.getItem("tasks")
        ? JSON.parse(localStorage.getItem("tasks"))
        : [];
}

// Load tasks on page refresh
function loadTasks() {
    const tasks = getTasks();
    tasks.forEach(task => renderTask(task));
}

// Delete task
function deleteTask(id) {
    let tasks = getTasks();
    tasks = tasks.filter(task => task.id !== id);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    document.querySelector(`li[data-id='${id}']`).remove();
}

// Edit task
function editTask(id) {
    const tasks = getTasks();
    const task = tasks.find(task => task.id === id);

    const newText = prompt("Edit task:", task.text);
    if (!newText || newText.trim() === "") return;

    task.text = newText;
    localStorage.setItem("tasks", JSON.stringify(tasks));

    document.querySelector(`li[data-id='${id}'] span`).textContent = newText;
}
