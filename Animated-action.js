function addTask(){
    const taskInput= document.getElementById("task");
    const lsit = document.getElementById("list");


    if(taskInput.value ===""){
        alert("Please eneter a task");
        return;
    }

    const li = document.createElement("li");
    li.innerHTML=`
    ${taskInput.value}
    <span onclick="removeTask(this)">X</span>
    `;

    lsit.appendChild(li);
    taskInput.value= ""
}

function removeTask(element){
    element.parentElement.style.animation= "fadeOut 0.4s ease forwards";
    setTimeout(()=>{
        element.parentElement.remove();
    }, 400);
}