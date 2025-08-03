document.addEventListener('DOMContentLoaded', () => {
    let todoInput = document.getElementById("todo-input");
    let addTaskButton = document.getElementById("addtaskbtn");
    let todolist = document.getElementById("todo-list")

    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];  // ya tho purana storage ya kuch bhi nahi

    tasks.forEach(task => renderTask(task))

    addTaskButton.addEventListener("click", () => {
        const taskText = todoInput.value.trim();
        if (taskText === "") return;

        //properties and unique value for 
        const newTask = {
            id: Date.now(),
            TEXT: taskText,
            completed: false,
        };

        tasks.push(newTask);
        saveTasks();
        renderTask(newTask);   //with using this we do not want to refresh the page for addng task in list
        todoInput.value = ""; //clear the taken input
        console.log(tasks);

    });

    function renderTask(task) {
        // console.log(task.TEXT);
        const li = document.createElement("li");

        li.setAttribute("data-id", task.id);

        if (task.completed) li.classList.add("completed")

        li.innerHTML = `
        <span>${task.TEXT}</span>
        <button>delete</button>`;



        li.addEventListener('click', (e) => {
            if (e.target.tagName === 'button') return;
            task.completed = !task.completed
            li.classList.toggle('completed')
            saveTasks()
        })



        li.querySelector("button")
            .addEventListener("click", (e) => {
                e.stopPropagation();
                //prevent toogle from firing 

                tasks = tasks.filter((t) => t.id !== task.id);
                li.remove();
                saveTasks();


            });

        todolist.appendChild(li);

    }

    function saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }





})