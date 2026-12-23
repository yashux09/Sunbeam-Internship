let taskInput = document.getElementById("taskInput");

let addTask = document.getElementById("addTask");

let taskList = document.getElementById("taskList");

let totalTasks = document.getElementById("totalTasks");

let completedTasks = document.getElementById("completedTasks");


// Add Task

addTask.addEventListener("click", function() {

    let task = taskInput.value.trim();

    // Check empty input

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    // Create list item

    let li = document.createElement("li");

    // Create left section

    let left = document.createElement("div");

    left.className = "task-left";

    // Create checkbox

    let checkbox = document.createElement("input");

    checkbox.type = "checkbox";

    // Create task text

    let span = document.createElement("span");

    span.innerText = task;

    // Completed functionality

    checkbox.addEventListener("change", function() {

        if (checkbox.checked) {
            span.classList.add("completed");
        }
        else {
            span.classList.remove("completed");
        }

        updateCount();

    });

    // Delete button

    let deleteBtn = document.createElement("button");

    deleteBtn.innerText = "Delete";

    deleteBtn.className = "delete";

    deleteBtn.addEventListener("click", function() {

        li.remove();

        updateCount();

    });

    // Append elements

    left.appendChild(checkbox);

    left.appendChild(span);

    li.appendChild(left);

    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    // Clear input

    taskInput.value = "";

    updateCount();

});


// Update Total and Completed Tasks

function updateCount() {

    let allTasks = taskList.querySelectorAll("li");

    let completed = taskList.querySelectorAll(
        "input[type='checkbox']:checked"
    );

    totalTasks.innerText = allTasks.length;

    completedTasks.innerText = completed.length;

}