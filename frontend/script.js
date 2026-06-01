const API_URL = "http://localhost:5000/tasks";

const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");

async function fetchTasks() {
    const response = await fetch(API_URL);
    const tasks = await response.json();

    taskList.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");

        li.innerHTML = `
            <span class="${task.completed ? 'completed' : ''}">
                ${task.title}
            </span>

            <div class="actions">
                <button
                    class="complete-btn"
                    onclick="toggleTask(${task.id})"
                >
                    ✓
                </button>

                <button
                    class="delete-btn"
                    onclick="deleteTask(${task.id})"
                >
                    X
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

addBtn.addEventListener("click", async () => {
    const title = taskInput.value.trim();

    if (!title) return;

    await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type":"application/json"
        },
        body: JSON.stringify({ title })
    });

    taskInput.value = "";
    fetchTasks();
});

async function toggleTask(id) {
    await fetch(`${API_URL}/${id}`, {
        method:"PUT"
    });

    fetchTasks();
}

async function deleteTask(id) {
    await fetch(`${API_URL}/${id}`, {
        method:"DELETE"
    });

    fetchTasks();
}

fetchTasks();