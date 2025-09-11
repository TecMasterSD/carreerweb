const resources = require('../models/resources');
exports.getresources = async(req , res) =>{
    try{
     const resources = await resources.find();
    res.json(resources);
    }catch(error){
     res.status(500).json({erorr: error.message})
    }
};

exports.postresources = async(req , res)=>{
        try{
            const resources = await resources.create(req.body);
            res.status(200).json(resources);
        }catch(error){
            res.status(400).json({error : erorr.message});
        }
} ;

exports.updateresources = async(req , res) =>{
    try{
    const resourcesId = req.params.id;
    const updateresources = await resources.findByIdAndUpdate(resourcesId , req.body);
    res.json(updateresources);
    }catch(error){
        res.status(400).json({error: error.message})
    }
};

exports.deleteresources = async(req , res)=>{
   try{
    const resourcesId = req.params.id;
    await resources.findByIdAndDelete(resourcesId);
    res.json({message:"resoucres delete sucessfully"})
   }catch(error){
    res.status(400).json({error: error.message})
   }
}