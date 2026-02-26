import React from 'react'
import axios from "axios"
import {useNavigate}from "react-router-dom"

function CreatePost() {

  const navigate = useNavigate()
  
    const hendelSubmit = async (e)=>{
      e.preventDefault();
      const formData= new FormData(e.target)
      axios.post("http://localhost:4000/create-post",formData)
      .then((res)=>{
        console.log(res);
        
        alert("Post Created Successfully")
        navigate("/feed")
        // res.target.reset()
      })
      .catch((err)=>{
        console.log("Error Creating Post");
        alert("Error Creating Post")
        
      })
    }

  return (
    <>
    <section className="create-post-section">
        <h1>Create Post </h1>
        <form onSubmit={hendelSubmit} >
            <input type="file" name= "image" accept='image/*' />
            <input type="text" name='caption' placeholder='Enter Caption' required />
            <button type='submit'>Submit</button>
        </form>
    </section>
    
    </>
  )
}

export default CreatePost