// const express = require("express");
// const mongoose = require("mongoose");
// // const bodyParser = require("body-parser");
// const app = express();

// // Connect to MongoDB
// mongoose.connect("mongodb://localhost:27017/todolistDB");

// // Schema
// const taskSchema = {
//   name: String
// };

// const Task = mongoose.model("Task", taskSchema);

// // Middleware
// app.set("view engine", "ejs");
// app.use(express.urlencoded({ extended: true }));
// app.use(express.static("public"));

// // Routes
// app.get("/", async (req, res) => {
//   const tasks = await Task.find();
//   res.render("ToDo", { tasks });
// });

// app.post("/", async (req, res) => {
//   const taskName = req.body.newTask;
//   const task = new Task({ name: taskName });
//   await task.save();
//   res.redirect("/");
// });

// app.post("/delete", async (req, res) => {
//   const taskId = req.body.checkbox;
//   await Task.findByIdAndDelete(taskId);
//   res.redirect("/");
// });

// // Server
// app.listen(3000, () => {
//   console.log("Server started on port 3000");
// });
const express = require("express");
const app = express();
const PORT = 3000;
const path = require("path")
const DbConnection = require("./config/DataBase.js")
const ToDoroute = require("./Router/ToDo.Route.js")
const cors = require("cors")
const AuthRoute = require("./Router/User.Route.js");
const auth = require("./Middleware/Auth.js");
app.set("view engine","ejs")
app.use(express.static("Public"))
app.use(express.urlencoded({extended:true}))
app.use("./uploads",express.static(path.join(__dirname,'uploads')));
app.use(express.json())
app.use(cors())
// DB Connection 
DbConnection()

// Router 
app.use('/User',AuthRoute)
app.use(auth)
app.use('/todo',ToDoroute)



console.log("To Do");


app.listen(PORT,()=>{
    console.log(`Server is Connected PORT: ${PORT}`);
    
})
