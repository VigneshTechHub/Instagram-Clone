import React, { useEffect, useState } from "react";
import axios from "axios";

function Profile()
{
    const [profile , setProfile] = useState(null);

    const [followers, setFollowers] = useState([]);

    const [unfollow , setUnFollow] = useState(0);

    useEffect(()=>{
     axios.get("http://localhost:3000/profile")
     .then((data)=> {setProfile(data.data)})
     .catch((error)=> console.log(error))

     axios.get("http://localhost:3000/followers")
     .then((data)=>{setFollowers(data.data)})
     .catch((error)=>{console.log(error)})

    },[unfollow])

function handleonchange(e){

      setProfile((pre)=> ({
        ...pre,
        [e.target.name]:e.target.value
      }))
}

const handleUpdate = async ()=>{
    axios.put("http://localhost:3000/profile",profile)
    .then(console.log("Updated"))
    .catch((error)=>{console.log(error)})
}

const handleUnFollow = async (id)=>{
axios.delete(`http://localhost:3000/followers/${id}`)
.then(()=> alert('Un Followed'))
.then(setUnFollow(!unfollow))
.catch((error)=>{console.log(error)});

}

return(
<div>

        {profile ? ( <div className=" m-5">
    <img className="profile rounded-circle" src={profile.profilePic}alt="ProfilePic"/>
    <h5>{profile.username}</h5>

    <input name="username" value={profile.username} className="form-control my-4" onChange={handleonchange}/>
 
    <input name="profilePic" value={profile.profilePic} className="form-control" onChange={handleonchange}/>

    <button className="btn btn-primary my-4" onClick={handleUpdate}> Update</button>
    
    </div>
    ):
 (<div> Loading </div>)}
        
  {followers.length > 0 ? 
  (<div>{followers.map((follower)=>(
<div className="d-flex" key={follower.id}>
  {follower.username}  
  <button onClick={()=>{handleUnFollow(follower.id)}} className="btn btn-secondary ms-auto">Un Follow </button>
</div>

  ))}</div>):
  (<div> Loding </div>) }

</div>
);}

export default Profile