const addBtn = document.getElementById("addTask");
const deleteAllBtn = document.getElementById("deleteAll");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");


addBtn.addEventListener("click", function(){

    const taskText = taskInput.value;

    if(taskText === ""){
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");

    li.className = "list-group-item d-flex justify-content-between";

    li.textContent = taskText;


    li.addEventListener("click", function()
    {
        li.classList.toggle("completed");
    });

 const deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Delete";

    deleteBtn.className = "btn btn-sm btn-danger";


    deleteBtn.addEventListener("click", function()
    {
        li.remove();
    });


    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    taskInput.value = "";
});


deleteAllBtn.addEventListener("click", function()
{

    taskList.innerHTML = "";

});