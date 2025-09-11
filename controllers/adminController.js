const { json } = require('express');
const admin = require('../models/admin');

exports.getadmoin = async(req ,  res) =>{
    try{
        const admin = await admin.find()
        res,json(admin);
    }catch(error) {
        res.status(500).json({error : error.message})
    }
};

exports.postadmin = async(req , res )=> {
    try{
    const postadmin =   await admin.create(req.body)
    res.status(200).json(postadmin)
    }catch(error){
        res.status(400).json({error: error.message})
    }
};

exports.updateadmin = async(req  ,res) => {
    try{
        const dminId  = req.params.id; 
        const updateadmin = await admin.findByIdAndUpdate(admin , req.body);
        res.json(updateadmin)
    }catch(error) {
        res.status(400).json({error : error.message})
    }
};


exports.deleteadmin = async(req , res)  => {
    try{
    const adminId = req.params.id; 
    await admin.findByIdAndDelete(adminId)
    }catch(error){
        res.status(500).json({error : error.message})
    }
 }
