// Stato
let tasks = JSON.parse(localStorage.getItem("taskflow_tasks") || "[]");

// Helpers
function save() { localStorage.setItem("taskflow_tasks", JSON.stringify(tasks)); }
function qs(sel) { return document.querySelector(sel); }

// Render
function render() {
    const list = qs("#taskList");
    const empty = qs("#emptyState");
    list.innerHTML = "";

    const catFilter = qs("#filterCategory").value;
    const priFilter = qs("#filterPriority").value;

    const filtered = tasks.filter(t => {
        const okCat = catFilter === "tutte" || t.category === catFilter;
        const okPri = priFilter === "tutte" || t.priority === priFilter;
        return okCat && okPri;
    });

    if (filtered.length === 0) {
        empty.style.display = "block";
    } else {
        empty.style.display = "none";
    }

    filtered.forEach((t, i) => {
        const li = document.createElement("li");
        li.className = "task" + (t.completed ? " completed" : "");

        li.innerHTML = `
      <div class="task-info">
        <span class="task-title">${t.title}</span>
        <span class="task-meta">${t.category} | Priorità: ${t.priority}</span>
      </div>
      <div class="task-actions">
        <button class="done">✔</button>
        <button class="delete">🗑</button>
      </div>
    `;

        li.querySelector(".done").onclick = () => { t.completed = !t.completed; save(); render(); };
        li.querySelector(".delete").onclick = () => { tasks.splice(i, 1); save(); render(); };

        list.appendChild(li);
    });
}


// Add task
qs("#addBtn").addEventListener("click", () => {
    const title = qs("#taskTitle").value.trim();
    if (!title) return;
    const cat = qs("#taskCategory").value;
    const pri = qs("#taskPriority").value;
    tasks.push({ title, category: cat, priority: pri, completed: false });
    save();
    qs("#taskTitle").value = "";
    render();
});

// Filtri
qs("#filterCategory").addEventListener("change", render);
qs("#filterPriority").addEventListener("change", render);

// Init
function init() {
    qs("#year").textContent = new Date().getFullYear();
    render();
}
document.addEventListener("DOMContentLoaded", init);
