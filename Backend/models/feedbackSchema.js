
const mongoose=require('mongoose')


const feedbackSchema=new mongoose.Schema({

    name:{
        type:String,
        required:true
    },
    rating:{
        type:Number,
        required:true
    },
    comments:{
        type:String,
        required:true,
    },
    createAt:{
        type:Date
    }
},{timestamps:true})

module.exports =mongoose.model('Feedback',feedbackSchema)