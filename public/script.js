const MyToDo = document.querySelector("#MyToDo")
const todoForm = document.querySelector("#todoForm")
const taskList = document.querySelector("#taskList")

function checkAuth(){
    const token = localStorage.getItem("token")
    if(!token){
        window.location.href = "login.html"

    }
    return token
}

const token = checkAuth()

const apiUrl = "http://localhost:3000/todo";

// Load Taask 
// const loadTasks = async () => {
//     const res = await fetch(apiUrl);
//     // const tasks = await res.json();
//     // taskList.innerHTML = "";
//     // tasks.forEach(task => {
//     //     const li = document.createElement("li");
//     //     li.textContent = task.MyToDo;
//     //     taskList.appendChild(li);
//     // });
// };
// add New ToDo 
todoForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const newTask = MyToDo.value.trim();
    if (!newTask) return;

    const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`, // send token
        },
        body: JSON.stringify({ MyToDo: newTask }) // ✅ must match schema
    });

    if (response.ok) {
        MyToDo.value = "";  // clear input
        table.replaceData();         // refresh task list
    } else {
        console.error("Failed to save task", response);
    }
});

// Load tasks on page load
// loadTasks();