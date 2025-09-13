const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Sample default tasks (first time only)
const defaultTasks = [
  "Revise Java Collections Framework",
  "Practice 5 SQL queries (Joins & Subqueries)",
  "Complete Data Structures notes",
  "Update resume with Patent – Napkin Dissolution System",
  "Upload To-Do List Website to GitHub",
  "Solve 3 LeetCode easy problems",
  "Prepare HR interview answers",
  "Apply for 2 jobs today",
  "Read about Spring Boot basics",
  "Deploy project on GitHub Pages",
  "Clean downloads folder",
  "Go for a 30-minute walk"
];

// Load tasks when page starts
window.onload = () => {
  let tasks = JSON.parse(localStorage.getItem("tasks"));
  
  // If no tasks in localStorage, load default ones
  if (!tasks || tasks.length === 0) {
    tasks = defaultTasks.map(text => ({ text, completed: false }));
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
  
  tasks.forEach(task => {
    const li = createTaskElement(task.text, task.completed);
    taskList.appendChild(li);
  });
};

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return alert("Please enter a task");

  const li = createTaskElement(taskText);
  taskList.appendChild(li);

  saveTasks();
  taskInput.value = "";
}

function createTaskElement(text, completed = false) {
  const li = document.createElement("li");
  if (completed) li.classList.add("completed");

  const span = document.createElement("span");
  span.textContent = text;
  span.onclick = () => {
    li.classList.toggle("completed");
    saveTasks();
  };

  const actions = document.createElement("div");
  actions.className = "actions";

  // ✅ Edit button
  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.onclick = () => {
    const newText = prompt("Edit your task:", span.textContent);
    if (newText !== null && newText.trim() !== "") {
      span.textContent = newText.trim();
      saveTasks();
    }
  };

  // ❌ Delete button
  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.onclick = () => {
    li.remove();
    saveTasks();
  };

  actions.appendChild(editBtn);
  actions.appendChild(delBtn);
  li.appendChild(span);
  li.appendChild(actions);

  return li;
}

function saveTasks() {
  const tasks = [];
  document.querySelectorAll("#taskList li").forEach(li => {
    tasks.push({
      text: li.firstChild.textContent,
      completed: li.classList.contains("completed")
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
