import React from 'react'
import { useNavigate } from 'react-router-dom'
function Sidebar() {

  const navigate = useNavigate();

  return (

    <div className='m-2'>
    
<div className='position-fixed top-0 start-0 d-flex flex-column gap-3'>
   <img className='imageText' src="src\assets\Instagram_logo.svg.png" alt=""/>
   <div><i className="bi bi-house-door-fill"></i> Home</div>
   <div><i className="bi bi-search"></i> Search</div>
   <div><i className="bi bi-compass"></i> Explore</div>
   <div><i className="bi bi-camera-reels"></i> Reels</div>
   <div><i className="bi bi-chat-dots "></i> Message</div>
   <div><i className="bi bi-heart"></i> Notifications</div>
   <div><i className="bi bi-plus-square"></i> Create</div>
   <div><i className="bi bi-speedometer2"></i> Dashboard</div>
   <div onClick={()=>{navigate("/profile")}}><i className="bi bi-person-circle"></i> Profile</div>
  </div>
   
   <div className='mb-3 position-fixed bottom-0 d-flex flex-column gap-3'>
    <div><i className="bi bi-list"></i> More</div>
    <div><i className="bi bi-threads"></i> Also from Meta</div>
   </div>

</div>
   
  )
}
export default Sidebar