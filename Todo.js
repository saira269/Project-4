

    const taskInput = document.getElementById("taskInput");
    const taskList = document.getElementById("taskList");

    // Load tasks on page load
    document.addEventListener("DOMContentLoaded", loadTasks);

    function addTask() {
      const taskText = taskInput.value.trim();
      if (taskText === "") return;

      const task = {
        text: taskText,
        completed: false
      };

      saveTask(task);
      taskInput.value = "";
      loadTasks();
    }

    function saveTask(task) {
      let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
      tasks.push(task);
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    function loadTasks() {
      taskList.innerHTML = "";
      let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

      tasks.forEach((task, index) => {
        const li = document.createElement("li");
        if (task.completed) li.classList.add("completed");

        li.innerHTML = `
          <div class="task-left" onclick="toggleTask(${index})">
            <span>${task.completed ? "✅" : "⭕"}</span>
            <span>${task.text}</span>
          </div>
          <button class="delete-btn" onclick="deleteTask(${index})">🗑️</button>
        `;

        taskList.appendChild(li);
      });
    }

    function toggleTask(index) {
      let tasks = JSON.parse(localStorage.getItem("tasks"));
      tasks[index].completed = !tasks[index].completed;
      localStorage.setItem("tasks", JSON.stringify(tasks));
      loadTasks();
    }

    function deleteTask(index) {
      let tasks = JSON.parse(localStorage.getItem("tasks"));
      tasks.splice(index, 1);
      localStorage.setItem("tasks", JSON.stringify(tasks));
      loadTasks();
    }