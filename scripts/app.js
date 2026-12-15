//this is just a variable that i will use instead of using the entire link
const ServerName = "https://106api-b0bnggbsgnezbzcz.westus3-01.azurewebsites.net/api/tasks";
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

    // 3. Send to the server
    $.ajax({
        type: "POST", // HTTP Verb: CREATE
        url: ServerName,
        //here is the difference 
        data: JSON.stringify(taskToSave),
        contentType:"application/json",// xml could be the legacy version
        //
        success: function(created){
            console.log(created);
            loadTask();
        },
        error: function(notcreated){
            console.log(notcreated);
        }
    })

}

function updateTask(){
    $.ajax(
        {
            type:"PUT", //HTTP Verb: Update
            url: "https://106api-b0bnggbsgnezbzcz.westus3-01.azurewebsites.net/api/tasks/1",
            data: JSON.stringify({
                title:"hello Vlad",
                budget: 99999,
            }),
            contentType: "application/json",
            success: function(updated)
            {
                console.log(updated);
            },error: function(notUpdated)
            {
                console.log(notUpdated);
            }
        }
    )
}


function loadTask()
{
    $.ajax({
        type: "GET", //HTTP Verb: Read
        url: ServerName, //Destination
        dataType:"json",
        success: function(data){
            console.log(data);
            //load all the messages that we have in to the server
            //please find a solution to do this.
            //hint: use a for loop
            for(let i=0; i<data.length; i++)
            {
            displayTask(data[i]);
            }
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

//test



