
const Feedback=require('../models/feedbackSchema')

exports.createPost=async(req,res,next)=>{

    const{name,rating,comments}=req.body

    try{
        const feedback=await Feedback.create({
            name,
            rating,
            comments
        })
        res.status(200).json({
            success:true,
            data:feedback
        })

    }catch(err){
        console.log(err.message);
        next(err)
        
    }
}

exports.getPost=async(req,res,next)=>{

    try{
        const feedback=await Feedback.find()
        res.status(200).json({
            success:true,
            data:feedback
        })
    }catch(err){
        console.log(err.message);
        next(err);
    }
}