
    function add(){
        var tasktext = document.getElementById("inputitem")
        var tasktextvalue = tasktext.value.trim()
        if(tasktextvalue==""){
            alert("Please add a task")
        } else {
            var taskcontaineradd = document.getElementById("taskadd")
            var addtaskelement = document.createElement("div")
            addtaskelement.className = "task"
            addtaskelement.innerHTML = `
                <h3>${tasktextvalue}</h3> 
                <button class="donebtn" onclick="done(this)">Done</button>
                <button class="deletebtn" onclick="del(this)">Delete</button>
            `
            taskcontaineradd.appendChild(addtaskelement)

            updateTaskCount(1)

            var containerstyle = document.getElementById("container")
            if (Number(document.getElementById("taskcount").textContent) >= 7) {
                containerstyle.style.height = "200vh"
            }

            tasktext.value = ""  
        }
    }

    function done(button){
        if (button.disabled) {
            alert("This task is already marked as done.")
            return
        }
        button.style.backgroundColor = "green"
        button.style.color = "white"
        button.disabled = true
        updateTaskCount(-1)
    }

    function del(button){
        if (button.disabled) {
            alert("This task is already deleted.")
            return
        }
        button.disabled = true 
        button.parentElement.remove()
        
    }

    function updateTaskCount(change) {
        var countElement = document.getElementById("taskcount")
        var currentCount = Number(countElement.textContent)
        var newCount = currentCount + change
        countElement.textContent = newCount >= 0 ? newCount : 0
    }


