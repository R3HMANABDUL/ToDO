//Build Tabulator
var table = new Tabulator("#taskList", {
  layout: "fitColumns",
  ajaxURL: "http://localhost:3000/todo",
  ajaxConfig: {
    method: "GET",
    headers: {
      "Authorization": `Bearer ${token}`, // ✅ send JWT here
    },
  },

  // ✅ this must be OUTSIDE ajaxConfig
  ajaxResponse: function (url, params, response) {
    // Return only the array
    return response.ToDoData; 
  },

  pagination: true,
  paginationSize: 10,
  placeholder: "No Data Set",

  columns: [
    { title: "ToDoTask", field: "MyToDo" },
    { title: "CreatedAt", field: "createdAt" },
    {
      title: "Actions",
      formatter: function (cell) {
        const data = cell.getData();
        return `
          <button onclick="ViewToDo('${data._id}')">View</button>
          <button onclick="DeleteToDo()">Delete</button>
          <button onclick="UpdateToDo()">Update</button>
        `;
      },
    },
  ],
});

// todo view for Using find method of array 

function ViewToDo(id) {
    const row = table.getData().find(task => task._id === id);

    if (row) {
        document.getElementById("taskDetail").innerHTML =
            `Task: ${row.MyToDo} <br> Created At: ${new Date(row.createdAt).toLocaleString()}`;
        document.getElementById("viewModal").style.display = "block";
    } else {
        alert("Task not found!");
    }
}

function closeModal() {
    document.getElementById("viewModal").style.display = "none";
}