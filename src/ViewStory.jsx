import React, { useEffect, useState } from 'react'
import { useParams,Link,useNavigate } from 'react-router-dom'


function ViewStory() {
const {id ,tot} = useParams();
const [stories,setStories] = useState(null)
const navigate  = useNavigate()

useEffect( ()=> {
fetch(`http://localhost:3000/stories/${id}`)
.then((data)=> data.json())
.then((data)=> setStories(data))
.catch((error)=> console.log(error))
 },[id])

const storyId = Number(id);
const totalStories = Number(tot);

if (storyId > totalStories || storyId <= 0) {
  navigate('/');
}

return (
    <div>{stories ? 
    <div className='d-flex  justify-content-center align-items-center'> 
    <Link to={`/stories/${Number(id)-1}/${tot}`}><i className="bi bi-arrow-left-circle-fill"></i></Link>
    <img className="vh-100" src={stories.image} alt="story"/> 
    <Link to={`/stories/${Number(id)+1}/${tot}`}><i className="bi bi-arrow-right-circle-fill"></i></Link>
    </div>:
    <div> Loading </div>}
    </div>
  )
}

export default ViewStory