class Task{
    constructor(description, status){
       this.description = description;
       this.status = status;
    }
}

let tasks = [
    new Task('pack spikes for track meet', 'todo'), 
    new Task('make my bed', 'todo'), 
    new Task('walk the dog', 'todo'),
    new Task('write draft english paper', 'doing'),
    new Task('sanding art project', 'doing'),
    new Task('wash the dishes', 'done'),
    new Task('finish math homework', 'done'),
    new Task('practice my trumpet', 'done')];
            
function drawCard(index, task){
    return `<div id="task-${index}" class="card">
        <div class="task-menu">
            <div class="menu-bar  ${task.status}">...</div>
            <ul class="task-menu-items">
                <li><a id="edit-task-${index}" onClick="editTask(${index}); return false;">Edit</a></li>
                <li><a id="delete-task-${index}" onClick="deleteTask(${index}); return false;">Delete</a></li>
            </ul>
        </div>
        ${task.description}
    </div>`
}

function drawTodoCards(){
    let output = '';
    tasks.forEach((task, index) => {
        if(task.status == 'todo'){
            output += drawCard(index, task);
        }
    });
    
    return output;
}

function drawDoingCards(){
    let output = '';
    
    tasks.forEach((task, index) => {
        if(task.status == 'doing'){
            output += drawCard(index, task);
        }
    });
    
    return output;
}



function drawDoneCards(){
    let output = '';
    
    tasks.forEach((task, index) => {
        if(task.status == 'done'){
            output += drawCard(index, task);
        }
    });
    
    return output;
}

function drawAllCards(){
    document.getElementById('todo-cards').innerHTML = drawTodoCards();
    document.getElementById('doing-cards').innerHTML = drawDoingCards();
    document.getElementById('done-cards').innerHTML = drawDoneCards();
}

function createTask(){
    let taskId = document.getElementById('task-id');
    
    if(taskId && taskId.value !== ''){
        updateTask();
    } else {
        let description = document.getElementById('task-description').value;
        let status = document.getElementById('task-status').value;
        
        let task = new Task(description, status);
        
        tasks.push(task);
        
        drawAllCards();
    }
}

function deleteTask(id){
    tasks.splice(id, 1);
    
    drawAllCards();
}

function editTask(id){
    let task = tasks[id];
    
    document.getElementById('task-description').value = task.description;
    document.getElementById('task-status').value = task.status;
    
    let taskIdField = document.getElementById('task-id');
    if(!taskIdField){
        let form = document.getElementById('task-form');
        taskIdField = document.createElement('input');
        taskIdField.type = 'hidden';
        taskIdField.id = 'task-id';
        form.appendChild(taskIdField);
    }
    taskIdField.value = id;
    
    document.getElementById('add-task').textContent = 'Update';
}

function updateTask(){
    let id = document.getElementById('task-id').value;
    let description = document.getElementById('task-description').value;
    let status = document.getElementById('task-status').value;
    
    tasks[id].description = description;
    tasks[id].status = status;
    
    resetForm();
    drawAllCards();
}

function resetForm(){
    document.getElementById('task-description').value = '';
    document.getElementById('task-status').value = 'todo';
    
    let taskIdField = document.getElementById('task-id');
    if(taskIdField){
        taskIdField.value = '';
    }
    
    document.getElementById('add-task').textContent = 'Add';
}

drawAllCards();
