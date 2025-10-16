const express = require("express");
const ToDo = require("../Model/ToDo.Model")
const auth = require("../Middleware/Auth")
const router = express.Router();




router.get("/", auth, async (req, res) => {
  try {
    const ToDolist = await ToDo.find({ userId: req.user.id });
    res.json({ ToDoData: ToDolist }); // ✅ send array directly
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch tasks", error });
  }
});

router.post("/", auth, async (req, res) => {
  try {
    const { MyToDo } = req.body;
    console.log(req.body);
    const ToDoTask = new ToDo({ MyToDo, userId: req.user.id });
    const savedTodo = await ToDoTask.save();
    console.log(savedTodo);
    res.json(savedTodo); // ✅ ok to send object here
  } catch (error) {
    res.status(500).json({ message: "Failed to save task", error });
  }
});

module.exports = router;









module.exports = router