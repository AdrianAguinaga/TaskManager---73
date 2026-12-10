function saveTask()
{
    // 1.Get values from the DOM
    const title = $("#txtTitle").val();
    const desc  = $("#txtDescription").val();
    const color = $("#selColor").val();
    const date = $("#selDate").val();
    const status = $("#selStatus").val();
    const budget = $("#numBudget").val();

    //2. Create an Object using our class 
    const taskToSave = new Task(title,desc,color,date,status,budget);
    console.log(taskToSave);
}
//this is just a variable that i will use instead of using the entire link
const ServerName = "https://106api-b0bnggbsgnezbzcz.westus3-01.azurewebsites.net/api/tasks";

function loadTask()
{
    $.ajax({
        type: "GET", //HTTP Verb: Read
        url: ServerName, //Destination
        dataType:"json",
        success: function(data){
            console.log(data);
        },
        error: function(fail)
        {
            console.log(fail);
        } 

    })
}

function displayTask(task){
    let syntax = `
    <div class="task" style="border-color:${task.color}">
      <div class="info">
        <h4>${task.title}</h4>
        <p>${task.desc}</p>
      </div>
      <label class="status">${task.status}</label>
      <div class="date-budget">
        <label>Due: ${task.date}</label>
        <label>Budget: $${task.budget}</label>
      </div>
    </div>`;
    // inject the new HTML into the list 
    $(".list").append(syntax);
}

function init()
{
    console.log("hello from the init!");
    $("#btnSave").click(saveTask);
    //this is the hook that launch the loadtask fuction
    loadTask();
   
}

window.onload = init;//Force that the html and css gets resolved before that we
//execute the logic





