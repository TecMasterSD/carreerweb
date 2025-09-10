const mongoose = require('mongoose')


const usersShema = new mongoose.Schema({
    name : String , 
    email : {type : String , unique : true},
    password : String,
    Role : String
})
module.exports = mongoose.model("Users" , usersShema)