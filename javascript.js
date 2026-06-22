const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {

    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }

    renderTasks();
}

function addTask() {

    const text = taskInput.value;

    if (text === "") {
        return;
    }

    tasks.push({
        text: text,
        completed: false
    });

    saveTasks();

    renderTasks();

    taskInput.value = "";
}


function deleteTask(index) {

    tasks.splice(index, 1);

    saveTasks();

    renderTasks();

}
function editTask(index) {

    const updatedText = prompt(
        "Edit Task",
        tasks[index].text
    );

    if (updatedText) {

        tasks[index].text = updatedText;

        saveTasks();

        renderTasks();

    }

}
function toggleComplete(index) {

    tasks[index].completed =
        !tasks[index].completed;

    saveTasks();

    renderTasks();

}
function filterTasks(type) {

    taskList.innerHTML = "";

    let filteredTasks;

    if (type === "active") {

        filteredTasks =
            tasks.filter(task => !task.completed);

    }

    else if (type === "completed") {

        filteredTasks =
            tasks.filter(task => task.completed);

    }

    else {

        filteredTasks = tasks;

    }

    filteredTasks.forEach((task, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
        <label>
<input
type="checkbox"
class="complete-checkbox"
data-index="${index}"
${task.completed ? "checked" : ""}>

${task.text}
</label>

<button class="edit-btn"
data-index="${index}">
Edit
</button>

<button class="delete-btn"
data-index="${index}">
Delete
</button>
        `;

        taskList.appendChild(li);

    });

}
function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

       li.innerHTML = `
<label>

<input
type="checkbox"
class="complete-checkbox"
data-index="${index}"
${task.completed ? "checked" : ""}>

${task.text}

</label>

<button class="edit-btn"
data-index="${index}">
Edit
</button>

<button class="delete-btn"
data-index="${index}">
Delete
</button>
`;
        taskList.appendChild(li);

    });

}

addBtn.addEventListener("click", addTask);
taskList.addEventListener("click", function(event) {

    const index = event.target.dataset.index;

    if (event.target.classList.contains("delete-btn")) {

        deleteTask(index);

    }

    if (event.target.classList.contains("edit-btn")) {

        editTask(index);

    }

});
taskList.addEventListener("change", function(event) {

    const index = event.target.dataset.index;

    if (event.target.classList.contains("complete-checkbox")) {

        toggleComplete(index);

    }

});

loadTasks();