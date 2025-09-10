const mongoose = require('mongoose');


const  careersSchema = new mongoose.Schema({
    Title : String,
    Description : String,
    Domain: String,
    Required_Skills:[{type : mongoose.Schema.ObjectId , ref:"skills"}],
    Education_Path : String,
    Expected_Salary : String
});
module.exports = mongoose.model("careers" , careersSchema);