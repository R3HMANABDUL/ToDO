const express = require("express");
const User = require("../Model/User.Model.js")
const router = express.Router();
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken");

const dotenv = require("dotenv") 
dotenv.config()
// register 

router.post("/register",async(req,res)=>{
try {
    const {username,email,password} = req.body;
    const existingUser = await User.findOne({$or:[{username},{email}]})
    if(existingUser) if(existingUser) return res.status(400).json({message:"User already exist"})

        const HashPassword =await bcrypt.hash(password,10)
        const NewUser = new User({username,email,password:HashPassword} )
        const SaveUser = await NewUser.save()
        res.json({User:SaveUser})
} catch (error) {
        console.error('Error registering user:', error)
        res.status(500).json({ message: 'Internal server error' })
}
})


// register 
router.post("/login",async(req,res)=>{
    try {
    const {username,password} = req.body;
    const loginUser = await User.findOne({username})
    if(!loginUser) return res.status(400).json({message:"userNotFound"})
        const isMatch = await bcrypt.compare(password,loginUser.password)
        if(!isMatch) return res.status(400).json({message:"Invalid credentials"})
        const Token = jwt.sign(
        {
            id:loginUser._id,
            username:loginUser.username

        },
             process.env.JWT_SECRET,
        {
            expiresIn: '1h'

        }
        )
        res.json({ Token })
} catch (error) {
        console.error('Error logging in user:', error)
        res.status(500).json({ message: 'Internal server error' })
}
})



module.exports = router