const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Add task
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    createTask(taskText);

    taskInput.value = "";
    saveTasks();
}

// Create task
function createTask(taskText) {
    const li = document.createElement("li");

    li.innerHTML = `
        <span>${taskText}</span>
        <button class="delete-btn" onclick="deleteTask(this)">
            Delete
        </button>
    `;

    // Complete task
    li.querySelector("span").addEventListener("click", function () {
        li.classList.toggle("completed");
        saveTasks();
    });

    taskList.appendChild(li);
}

// Delete task
function deleteTask(button) {
    button.parentElement.remove();
    saveTasks();
}

// Save tasks
function saveTasks() {
    localStorage.setItem("tasks", taskList.innerHTML);
}

// Load tasks
function loadTasks() {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
        taskList.innerHTML = savedTasks;

        document.querySelectorAll("#taskList li span").forEach(span => {
            span.addEventListener("click", function () {
                span.parentElement.classList.toggle("completed");
                saveTasks();
            });
        });
    }
}

// Enter key support
taskInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});

loadTasks();