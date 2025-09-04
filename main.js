

const  inputBox = document.getElementById('input');
const listBox = document.getElementById('list-box');

function addTask() {
    if (inputBox.value === "") {
        alert('Please add a task')
    }
    else {
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listBox.appendChild(li);

        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
        span.style.cursor = "pointer";
        
    }

   inputBox.value = "";
   leaveList();
}


    listBox.addEventListener("click", function(e){
        if(e.target.tagName === "LI") {
            e.target.classList.toggle("done");
            leaveList();
        }

        else if (e.target.tagName === "SPAN") {
            e.target.parentElement.remove();
            leaveList();
        }
    })

    function leaveList() {
        localStorage.setItem("data", listBox.innerHTML);
    }

    function showList() {
        listBox.innerHTML = localStorage.getItem("data");
    }

    showList();