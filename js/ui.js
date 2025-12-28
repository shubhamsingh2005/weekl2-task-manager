const taskList = document.getElementById("task-list");
const totalCount = document.getElementById("total-tasks");
const activeCount = document.getElementById("active-tasks");
const completedCount = document.getElementById("completed-tasks");

// Render tasks with modern UI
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

// Render task stats
function renderStats(tasks) {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const active = total - completed;

    totalCount.innerHTML = `<i class="fas fa-layer-group"></i> Total: ${total}`;
    activeCount.innerHTML = `<i class="fas fa-hourglass-half"></i> Active: ${active}`;
    completedCount.innerHTML = `<i class="fas fa-check"></i> Completed: ${completed}`;
}

// Add edit functionality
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
