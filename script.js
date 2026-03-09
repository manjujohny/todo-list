function addTask() {
    let todo = document.getElementById('todoData').value;
    if (todo == "") return; 

    let li = document.createElement('li');
    li.className = "list-group-item";

    li.innerHTML = `
        <li class="flex items-center justify-between">

            <div class="flex items-center gap-3">
                <i class="fa-regular fa-circle-check text-purple-600 text-xl"></i>
                <span class="task-text">${todo}</span>
            </div>

            <div class="flex gap-5 text-purple-600">
                <button class="btn btn-sm btn-outline-secondary me-2" onclick="editTask(this)">
                    <i class="fa-solid fa-pen"></i>
                </button>
                <button class="btn btn-sm btn-outline-danger" onclick="deleteTask(this)">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>

        </li>
    `;

    document.getElementById('todoList').appendChild(li);
    document.getElementById('todoData').value = ""; 
}

function editTask(emt) {
    let taskSpan = emt.closest("li").querySelector(".task-text");
    let oldText = taskSpan.textContent.trim();

    let newTxt = prompt("Edit Task", oldText);
    if (newTxt !== null && newTxt.trim() !== "") {
        taskSpan.textContent = newTxt;
    }
}

function deleteTask(emt) {
    let li = emt.closest("li");
    li.remove();
}