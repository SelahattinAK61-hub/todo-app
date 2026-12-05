const addButton = document.querySelector("#add-task");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");

function addTask() {
  const text = taskInput.value;
  taskInput.value = "";
  if (text === "") {
    return;
  }
  const newItem = document.createElement("li");
  newItem.textContent = text;
  taskList.appendChild(newItem);

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  newItem.appendChild(deleteButton);

  deleteButton.addEventListener("click", function () {
    newItem.remove();
  });
}

addButton.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (e) {
  console.log(e.key);
  if (e.key === "Enter") {
    addTask();
  }
});