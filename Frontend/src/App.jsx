import { useState } from 'react'
import './App.css'
import axios from 'axios'
import StarRating from './StarRating'
import Details from './Details'
function App(){

  const[name,setName]=useState('')
  const[rating,setRating]=useState('')
  const[comments,setComments]=useState('')

  const handleSubmit=async(e)=>{
     e.preventDefault()
    const data={
      name,
      rating,
      comments
    }
  try{
         const res=await axios.post('http://localhost:5000/api/feedback/post',data)
         console.log(res.data);
         alert('post successfully')
  }catch(err){
    alert('feedback failed')
  }

  setName('')
  setRating('')
  setComments('')
  }


  return (
    <>
    <div className='container' >
          <h2>FeedBack Form</h2>
          <form className='form-container' onSubmit={handleSubmit} >

            <label>Name</label>
            <input value={name} 
            onChange={(e)=>setName(e.target.value)}
            type="text" 
            />
            <label>Rating</label>
            <input type="number" value={rating}
            min='1' max='5' aria-rowcount={3}
            onChange={(e)=>setRating(Number(e.target.value))}
            />
            <label>Comments</label>
            <textarea value={comments}
            onChange={(e)=>setComments(e.target.value)}
            >

            </textarea>
            
            <button type='submit' >Submit Feedback</button>

            <StarRating  rating={rating} />
          </form>
    </div>

    <div>
      <Details/>
    </div>

    </>
  )
}

export default App
