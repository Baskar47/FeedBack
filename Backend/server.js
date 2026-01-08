
const express=require('express')
const app=express();
const connectDb=require('./config/database')
const feedbackRoutes=require('./routes/feedbackRoutes')
const cors=require('cors')

app.use(express.json())
connectDb();
app.use(cors({
    origin:['http://localhost:5174','http://localhost:5173'],
    credentials:true
}
))
app.use('/api/feedback',feedbackRoutes)

const port=5000;
app.listen(port,()=>{
    console.log(`server running port ${port}`)
})