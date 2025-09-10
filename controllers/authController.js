const User = require('../models/users')
const bcrypt = require('bcryptjs')
const crypto = require('crypto')
const jwt = require('jsonwebtoken')



exports.Register = async (req , res) => 
{
    const {name , email , password} = req.body
    if(await User.findOne({email}))
        return res.status(400).json({masg: "E-mail Existe!"})
    const hashed = await bcrypt.hash(password, 9)
    const user = await User.create({name , email , password : hashed})
    res.json(user)
}


exports.Login = async (req , res) => {
    const {email , password } = req.body
    const user = User.findOne({email});

 const token = jwt.sign({id : user._id }, process.env.JWT_SECRET,{expiresIn: "15m"})

 res.json({token , user : {id: user._id , name: user.name , email : user.email}})

   
}


