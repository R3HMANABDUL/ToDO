const mongoose = require("mongoose")

const ToDoSchema = new mongoose.Schema({
  MyToDo: {
    type: String,
    required: true
  },
      userId: { // Link task to user
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

},{ timestamps: true });



const ToDo = mongoose.model("ToDo",ToDoSchema);

module.exports =  ToDo