const createInputElement = document.querySelector("#todo-input");
const createButtonElement = document.querySelector("#todo-form button");
const todoListElement = document.querySelector("#todo-list");
const inputSearchElement = document.querySelector("#search");
const filterrButtonElements = document.querySelectorAll(".filters button");
const themeToggleBtn = document.querySelector("#theme-toggle");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
const savedTheme = localStorage.getItem("theme") || "dark";
if (savedTheme === "dark") {
  document.body.classList.add("dark");
} else {
  document.body.classList.remove("dark");
}

let searchValue = "";
let filterValue = "";
const saveToLocalStorage = () => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
};

const renderElements = () => {
  todoListElement.innerHTML = "";
  let customedTasks = [...tasks];

  customedTasks = customedTasks.filter((task) => {
    return task.name.toLowerCase().includes(searchValue.toLowerCase());
  });

  customedTasks = customedTasks.filter((task) => {
    if (filterValue === "active") return !task.isCompleted;
    else if (filterValue === "completed") return task.isCompleted;
    else return true;
  });

  customedTasks.forEach((task) => {
    const taskElement = document.createElement("li");
    todoListElement.append(taskElement);
    taskElement.classList.add("task");

    const checkboxElement = document.createElement("input");
    taskElement.append(checkboxElement);
    checkboxElement.setAttribute("type", "checkbox");
    checkboxElement.checked = task.isCompleted;

    if (task.isCompleted) taskElement.classList.add("completed");

    const nameElement = document.createElement("span");
    taskElement.append(nameElement);
    nameElement.innerText = task.name;

    checkboxElement.addEventListener("change", ({ target }) => {
      task.isCompleted = target.checked;
      if (target.checked) alert("Задача '" + task.name + "' успешно выполнена!");
      
      saveToLocalStorage();
      renderElements();
    });

    const deleteElement = document.createElement("button");
    taskElement.append(deleteElement);
    deleteElement.innerText = "x";

    deleteElement.addEventListener("click", () => {
      tasks = tasks.filter(t => t !== task);
      
      saveToLocalStorage(); 
      renderElements();
    });
  });
};
createButtonElement.addEventListener("click", (event) => {
  event.preventDefault();
  if (createInputElement.value.trim() === "") return;

  tasks.push({ name: createInputElement.value, isCompleted: false });
  createInputElement.value = "";

  saveToLocalStorage(); 
  renderElements();
});
themeToggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  
  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});
inputSearchElement.addEventListener("input", ({ target: { value } }) => {
  searchValue = value;
  renderElements();
});

filterrButtonElements.forEach((button) => {
  button.addEventListener("click", () => {
    filterrButtonElements.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    filterValue = button.dataset.filter;
    renderElements();
  });
});
renderElements();