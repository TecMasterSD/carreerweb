const feedbck = require('../models/feedback');


exports.getfeedback = async(req , res) => {
 try {
    
   const feedfack = await feedbck.find();
   res.json(feedfack);
 } catch (error) {
    res.status(401).json({erorr: error.message})
 }
    
};


exports.postfeedback = async(req , res)=> {
    try{
    const addfeedback   = await feedbck.create(req.body);
    res.status(201).json(addfeedback);
    }catch(error){
        res.status(400).json({erorr: error.message})
    }
};


exports.updatefeedback = async(req , res) =>{
try{
    const feedbackId = req.param.id;
    const updatefeedback = await feedbck.findByIdAndUpdate(feedbackId , req.body);
    res.json(updatefeedback);
}catch(error){
    res.status(400).json({error : error.message})
}
};

exports.deletefeedback = async(req , res) =>{
    try{
        const feedbackId = req.param.id;
        await feedbck.findByIdAndDelete(feedbackId);
        res.json({message: "feedback delete sucessfully"})
    }catch(error){
        res.status(500).json({error : error.message})
    }
}

