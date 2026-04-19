const taskInput=document.getElementById("task");
const notesInput=document.getElementById("notes")
const priorityInput=document.getElementById("priority");
const dateInput=document.getElementById("deadlineDate");
const timeInput=document.getElementById("deadlineTime");
const addTaskButton=document.getElementById("add");
const highList=document.getElementById("highList");
const midList=document.getElementById("midList");
const lowList=document.getElementById("lowList");

addTaskButton.addEventListener("click", ()=>{
    const task=taskInput.value;
    const notes=notesInput.value;
    const priority=priorityInput.value;
    const deadlineDate=dateInput.value;
    const deadlineTime=timeInput.value;
    if(task.trim()===""||deadlineDate===""||deadlineTime===""){
        alert("Please select a suitable tagline/deadline for your task. ")
        return;
    }

    const selectedDate=new Date(deadlineDate);
    const currentDate=new Date();
    if(selectedDate<=currentDate){
        alert("Please select an upcoming date for the deadline. ");
        return;
    }

    const taskItem=document.createElement("div");
    taskItem.classList.add("task");
    taskItem.innerHTML=
    `<p>${task}</p>
    <p>Notes: ${notes}</p>
    <p>Deadline Date: ${deadlineDate}</p>
    <p>Deadline Time: ${deadlineTime}</p>
    <button class="markDone">Mark Done</button>`;

    if(priorityInput.value==="Top"){
        highList.appendChild(taskItem);
    }
    else if(priorityInput.value==="Standard"){
        midList.appendChild(taskItem);
    }
    else{
        lowList.appendChild(taskItem);
    }
    taskInput.value="";
    notesInput.value=""
    priorityInput.value="top";
    dateInput.value="";
    timeInput.value="";
});
highList.addEventListener("click", (event)=>{
    if(event.target.classList.contains("markDone")){
        const taskItem=event.target.parentElement;
        taskItem.remove()
    }
});
midList.addEventListener("click", (event)=>{
    if(event.target.classList.contains("markDone")){
        const taskItem=event.target.parentElement;
        taskItem.remove()
    }
});
lowList.addEventListener("click", (event)=>{
    if(event.target.classList.contains("markDone")){
        const taskItem=event.target.parentElement;
        taskItem.remove()
    }
});
