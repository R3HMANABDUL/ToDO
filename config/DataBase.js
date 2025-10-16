const mongoose = require("mongoose")

const DbConnection=async()=>{
    await mongoose.connect("mongodb://localhost:27017/ToDoData")
    .then(()=>{
        console.log(`Data Base is Conected!`);
    })
    .catch((err)=>{
        console.log(err);
    })
}

module.exports =  DbConnection