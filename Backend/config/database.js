
const mongoose=require('mongoose')

const connectDB=async()=>{

    try{
        await mongoose.connect('mongodb://127.0.0.1:27017/feedback')
        .then(()=>console.log('Mongodb connected'))
    }catch(err){
        console.log('Mongodb not connected');  
    }
}

module.exports=connectDB