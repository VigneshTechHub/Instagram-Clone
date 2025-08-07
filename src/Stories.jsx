import React, { useEffect, useState } from 'react'
import { useNavigate} from 'react-router-dom';

function Stories() {
const [stories,setStories] = useState([]);

const navigate = useNavigate();

let tot = 0;

useEffect(()=>{
fetch("http://localhost:3000/stories")
.then((data)=> data.json())
.then((data)=> setStories(data))
.catch((error)=> console.log(error))
},[])



  return (
    <div className='story d-flex'>
     {
      <div className='d-none'>
       {tot = stories.length}
      </div>
     }
      {stories.length > 0 ?(
      stories.map((story)=> (
         <div key={story.id} className='mx-1' onClick={()=> {navigate(`/stories/${story.id}/${tot}`)}}>
          <div className='gradient-border'>
           <img src={story.user.profilePic} alt="dp" className='story-dp rounded-circle'/> 
          </div>
          <p className='text-truncate' style={{width:'50px'}}>{story.user.username}</p>
         </div>
         )
      ))

    :(<div>
      Story Loding
    </div>) }
    </div>
  )
}
export default Stories