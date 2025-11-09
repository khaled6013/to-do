const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");
    li.innerHTML = `
        <span>${taskText}</span>
        <div>
            <button class="edit">Edit</button>
            <button class="delete">Delete</button>
        </div>
    `;

    taskList.appendChild(li);
    taskInput.value = "";

    li.querySelector(".delete").addEventListener("click", function() {
        li.remove();
    });

    li.querySelector(".edit").addEventListener("click", function() {
        const newText = prompt("Edit your task:", li.querySelector("span").innerText);
        if (newText !== null && newText.trim() !== "") {
            li.querySelector("span").innerText = newText;
        }
    });
}
