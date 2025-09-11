const career = require('../models/careers');

exports.getCareer = async(req , res) =>{
try{
    const careers = await career.find();
    res.json( careers);
}catch (error){
    res.status(500).json({error: error.message})
}
};

exports.AddCareer = async(req , res)=>{
    try{
        const AddCareer = await career.create(req.body);
        res.status(201).json(AddCareer);
    }catch(error){
        res.status(400).json({error: error.message});
    }
};

exports.updateCateer = async(req , res) => {
    try{
    const CareerId = req.params.id;
    const updateCareer  = await career.findByIdAndUpdate(CareerId ,  req.body,{new: true});
    res.json(updateCareer);
    }catch(error){
        res.status(400).json({erorr:  error.message});
    }
};

exports.deleteCareer = async(req , res) =>{
    try{
        const CareerId = res.params.id;
         await career.findByIdAndDelete(CareerId);
        res.json({message: "Career deleted sucessfully"});
    }catch(erorr){
        res.status(500).json({erorr: erorr.message});
    } 
};

