let toDoList = [
    {
        id: 1,
        title: "Xin việc ở Google",
        status: true,
    },
    {
        id: 2,
        title: "Mua biệt thự",
        status: true,
    },
    {
        id: 3,
        title: "Cưới vợ",
        status: false,
    },
    {
        id: 4,
        title: "Mua xe hơi",
        status: false,
    },
    {
        id: 5,
        title: "Sinh con",
        status: false,
    },
    {
        id: 6,
        title: "Đi du lịch vòng quanh thế giới",
        status: false,
    }
];

let inputBox = document.getElementById("input-box");
let addButton = document.getElementById("add-button");
let listContainer = document.getElementById("list-container");

let todoList = [];

function addTask() {
    let taskTitle = taskInput.value.trim();
    if (taskTitle !== '') {
        let newTask = {
            id: Date.now(),
            title: taskTitle,
            status: false
        };
        toDoList.push(newTask);
        taskInput.value = '';
        renderTasks();
    }
};
addButton.addEventListener('click', addTask);

function renderTasks() {
    taskList.innerHTML = '';
    toDoList.forEach((task, index) => {
        let li = document.createElement('li');
        li.textContent = task.title;

        if (task.status) {
            li.classList.add('complete');
        }

        li.dataset.taskId = task.id; 

        li.addEventListener('click', () => toggleComplete(task.id));

        let deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'X';
        deleteBtn.style.marginLeft = '10px';
        deleteBtn.style.cursor = 'pointer';
        deleteBtn.style.backgroundColor = 'transparent';
        deleteBtn.style.border = 'none';

        deleteBtn.addEventListener('click', (event) => {
            event.stopPropagation();
            deleteTask(task.id);
        });
        
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

function toggleComplete(taskId) {
    const taskToUpdate = toDoList.find(task => task.id === taskId);
    if (taskToUpdate) {
        taskToUpdate.status = !taskToUpdate.status;
        renderTasks();
    }
}

function deleteTask(taskId) {
    toDoList = toDoList.filter(task => task.id !== taskId);
    renderTasks();
}

renderTasks();