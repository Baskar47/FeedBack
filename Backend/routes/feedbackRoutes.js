
const feedBackController=require('../Controller/feedbackController')
const express=require('express')
const router=express.Router()

router.post('/post',feedBackController.createPost)
router.get('/get',feedBackController.getPost)

module.exports=router