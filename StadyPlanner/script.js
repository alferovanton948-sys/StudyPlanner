const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskPriority = document.getElementById("taskPriority");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = "";

    const search = searchInput.value.toLowerCase();

    tasks.forEach((task, index) => {
        if (!task.title.toLowerCase().includes(search)) {
            return;
        }

        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        const info = document.createElement("div");

        const title = document.createElement("strong");
        title.className = "task-title";
        title.textContent = task.title;

        const details = document.createElement("p");
        details.textContent =
            "Термін: " + (task.date || "Не вказано") +
            " | Пріоритет: " + task.priority;


        info.append(title, details);

        const buttons = document.createElement("div");

        const complete = document.createElement("button");
        complete.className = "complete-btn";
        complete.textContent = task.completed
            ? "Відновити" : "Виконано";
        complete.onclick = () => toggleTask(index);

        const edit = document.createElement("button");
        edit.className = "edit-btn";
        edit.textContent = "Редагувати";
        edit.onclick = () => editTask(index);

        const remove = document.createElement("button");
        remove.className = "delete-btn";
        remove.textContent = "Видалити";
        remove.onclick = () => deleteTask(index);

        buttons.append(complete, edit, remove);
        li.append(info, buttons);
        taskList.appendChild(li);
    });

    document.getElementById("totalTasks").textContent =
        tasks.length;

    document.getElementById("completedTasks").textContent =
        tasks.filter(task => task.completed).length;
}

document.getElementById("addTask").onclick = function () {
    const title = taskInput.value.trim();

    if (!title) {
        alert("Введіть назву завдання!");
        return;
    }

    tasks.push({
        title: title,
        date: taskDate.value,
        priority: taskPriority.value,
        completed: false
    });

    taskInput.value = "";
    taskDate.value = "";

    saveTasks();
    renderTasks();
};

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function editTask(index) {
    const title = prompt(
        "Введіть нову назву завдання:",
        tasks[index].title
    );

    if (title && title.trim()) {
        tasks[index].title = title.trim();
        saveTasks();
        renderTasks();
    }
}

function deleteTask(index) {
    if (confirm("Видалити завдання?")) {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
    }
}

searchInput.addEventListener("input", renderTasks);

renderTasks();