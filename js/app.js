// Utilities
function generateId() {
    return Date.now() + Math.floor(Math.random() * 1000);
}

function isValidTaskTitle(title) {
    return title.trim().length >= 3;
}

// Storage
function saveTasks(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    let saved = localStorage.getItem("tasks");
    if (saved) return JSON.parse(saved);
    // Preload 15 tasks: 5 completed, 10 active
    return [
        { id: generateId(), title: "Finish project report", completed: true, dueDate: "2025-12-30", priority: "high" },
        { id: generateId(), title: "Prepare for placement interview", completed: true, dueDate: "2025-12-31", priority: "medium" },
        { id: generateId(), title: "Buy groceries", completed: true, dueDate: "", priority: "low" },
        { id: generateId(), title: "Clean room", completed: true, dueDate: "", priority: "low" },
        { id: generateId(), title: "Call parents", completed: true, dueDate: "", priority: "medium" },
        { id: generateId(), title: "Read JS tutorial", completed: false, dueDate: "2025-12-29", priority: "medium" },
        { id: generateId(), title: "Practice coding", completed: false, dueDate: "", priority: "high" },
        { id: generateId(), title: "Exercise", completed: false, dueDate: "", priority: "low" },
        { id: generateId(), title: "Prepare resume", completed: false, dueDate: "2025-12-28", priority: "high" },
        { id: generateId(), title: "Update LinkedIn", completed: false, dueDate: "", priority: "medium" },
        { id: generateId(), title: "Send project email", completed: false, dueDate: "", priority: "medium" },
        { id: generateId(), title: "Water plants", completed: false, dueDate: "", priority: "low" },
        { id: generateId(), title: "Meditate", completed: false, dueDate: "", priority: "low" },
        { id: generateId(), title: "Watch tech webinar", completed: false, dueDate: "", priority: "medium" },
        { id: generateId(), title: "Plan weekend trip", completed: false, dueDate: "", priority: "medium" }
    ];
}

// State
let tasks = loadTasks();

// DOM Elements
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskDue = document.getElementById("task-due");
const taskPriority = document.getElementById("task-priority");
const filterButtons = document.querySelectorAll(".filter-btn");
const clearCompletedBtn = document.getElementById("clear-completed");
const backupBtn = document.getElementById("backup-tasks");
const restoreInput = document.getElementById("restore-tasks");
const toggleThemeBtn = document.getElementById("toggle-theme");
const taskList = document.getElementById("task-list");
const totalCount = document.getElementById("total-tasks");
const activeCount = document.getElementById("active-tasks");
const completedCount = document.getElementById("completed-tasks");

// Task operations
function addTask(title, dueDate, priority) {
    const task = { id: generateId(), title: title.trim(), completed: false, dueDate, priority };
    tasks.push(task);
    saveTasks(tasks);
    return task;
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks(tasks);
}

function toggleTask(id) {
    tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    saveTasks(tasks);
}

function getFilteredTasks(filter) {
    if (filter === "active") return tasks.filter(t => !t.completed);
    if (filter === "completed") return tasks.filter(t => t.completed);
    return tasks;
}

function clearCompletedTasks() {
    tasks = tasks.filter(t => !t.completed);
    saveTasks(tasks);
}

function backupTasks() {
    const blob = new Blob([JSON.stringify(tasks, null, 2)], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "tasks-backup.json";
    link.click();
}

// Restore
restoreInput.addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = evt => {
        try {
            tasks = JSON.parse(evt.target.result);
            saveTasks(tasks);
            renderTasks(tasks);
            renderStats(tasks);
        } catch {
            alert("Invalid file");
        }
    };
    reader.readAsText(file);
});

// Rendering
function renderTasks(taskArray) {
    taskList.innerHTML = "";
    taskArray.forEach(task => {
        const li = document.createElement("li");
        li.dataset.id = task.id;
        li.dataset.priority = task.priority;
        li.className = task.completed ? "task completed" : "task";

        li.innerHTML = `
            <div class="task-left">
                <input type="checkbox" ${task.completed ? "checked" : ""}>
                <div class="task-info">
                    <span class="task-title">${task.title}</span>
                    ${task.dueDate ? `<span class="task-due"><i class="fas fa-calendar-alt"></i> ${task.dueDate}</span>` : ""}
                </div>
            </div>
            <div class="task-right">
                <span class="priority-badge ${task.priority}">${task.priority}</span>
                <button class="edit-btn"><i class="fas fa-edit"></i></button>
                <button class="delete-btn"><i class="fas fa-trash-alt"></i></button>
            </div>
        `;
        taskList.appendChild(li);
    });
    addDragEvents();
    addEditEvents();
}

function renderStats(tasks) {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const active = total - completed;

    totalCount.innerHTML = `<i class="fas fa-layer-group"></i> Total: ${total}`;
    activeCount.innerHTML = `<i class="fas fa-hourglass-half"></i> Active: ${active}`;
    completedCount.innerHTML = `<i class="fas fa-check"></i> Completed: ${completed}`;
}

// Edit tasks
function addEditEvents() {
    const editBtns = document.querySelectorAll(".edit-btn");
    editBtns.forEach(btn => {
        btn.addEventListener("click", e => {
            const li = e.target.closest("li");
            const id = Number(li.dataset.id);
            const task = tasks.find(t => t.id === id);
            const newTitle = prompt("Edit task title:", task.title);
            if (newTitle && newTitle.trim().length >= 3) {
                task.title = newTitle.trim();
                saveTasks(tasks);
                renderTasks(tasks);
                renderStats(tasks);
            } else if (newTitle) {
                alert("Title must be at least 3 characters");
            }
        });
    });
}

// Drag & Drop
let dragSrcEl = null;
function handleDragStart(e) { dragSrcEl = e.target; e.dataTransfer.effectAllowed = "move"; }
function handleDragOver(e) { e.preventDefault(); }
function handleDrop(e) {
    e.stopPropagation();
    if (dragSrcEl !== e.target && e.target.tagName === "LI") {
        const fromId = Number(dragSrcEl.dataset.id);
        const toId = Number(e.target.dataset.id);
        const fromIndex = tasks.findIndex(t => t.id === fromId);
        const toIndex = tasks.findIndex(t => t.id === toId);
        tasks.splice(toIndex, 0, tasks.splice(fromIndex, 1)[0]);
        saveTasks(tasks);
        renderTasks(tasks);
    }
}
function addDragEvents() {
    const items = document.querySelectorAll("#task-list li");
    items.forEach(item => {
        item.setAttribute("draggable", true);
        item.addEventListener("dragstart", handleDragStart);
        item.addEventListener("dragover", handleDragOver);
        item.addEventListener("drop", handleDrop);
    });
}

// Event Listeners
taskForm.addEventListener("submit", e => {
    e.preventDefault();
    const title = taskInput.value;
    const due = taskDue.value;
    const priority = taskPriority.value;
    if (!isValidTaskTitle(title)) return alert("Title min 3 chars");
    addTask(title, due, priority);
    taskInput.value = "";
    taskDue.value = "";
    renderTasks(tasks);
    renderStats(tasks);
});

taskList.addEventListener("click", e => {
    const li = e.target.closest("li");
    if (!li) return;
    const id = Number(li.dataset.id);
    if (e.target.type === "checkbox") toggleTask(id);
    if (e.target.classList.contains("delete-btn")) deleteTask(id);
    renderTasks(tasks);
    renderStats(tasks);
});

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderTasks(getFilteredTasks(btn.dataset.filter));
    });
});

clearCompletedBtn.addEventListener("click", () => { clearCompletedTasks(); renderTasks(tasks); renderStats(tasks); });
backupBtn.addEventListener("click", backupTasks);
toggleThemeBtn.addEventListener("click", () => { document.body.classList.toggle("dark"); });

// Initial render
document.addEventListener("DOMContentLoaded", () => {
    renderTasks(tasks);
    renderStats(tasks);
});
