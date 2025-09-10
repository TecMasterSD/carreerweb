const mongoose = require('mongoose');


const SkillsSchema = new mongoose.Schema({
    skill : {type: String, unique:true},
    experience : String,

});



module.exports = mongoose.model("skills",SkillsSchema )


