function generateId() {
    return Date.now() + Math.floor(Math.random() * 1000);
}

function isValidTaskTitle(title) {
    return title.trim().length >= 3;
}

function saveTasks(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    const saved = localStorage.getItem("tasks");
    if (saved) return JSON.parse(saved);

    // Preload 15 tasks (5 completed, 10 active)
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
