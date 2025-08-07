import axios from "axios";
import React, { useState, useEffect } from "react";

function Suggestion() {
  const [profile, setProfile] = useState(null);
  const [suggestion, setSuggestion] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/profile")
      .then((data) => data.json())
      .then((data) => setProfile(data))
      .catch((error) => console.log(error));
  },[]);

  useEffect(() => {
    fetch("http://localhost:3000/suggestion")
      .then((data) => data.json())
      .then((data) => setSuggestion(data))
      .catch((error) => console.log(error));
  },[]);

const handleFollowers = async (id,username)=>{
axios.post("http://localhost:3000/followers",{"id": id , "username": username})
.then(alert("followed"))
.catch((error)=>{console.log(error)})
}
  return (
    <div className='w-75 m-4 '>
      {profile ? (
        <div className='d-flex'>
          <img
            className=' dp rounded-circle'
            src={profile.profilePic}
            alt='Profile Pic'/>
            <b>{profile.username}</b>
            <small className='ms-auto text-primary mt-1'>Switch</small>
        </div>
      ) : (
        <p>Loding Data</p>
      )}
          <div className="d-flex mt-4">
            <p>Suggest for you</p>
            <small className="ms-auto mt-1">See All</small>
          </div>

      {suggestion.length > 0 ? (
        <div>{suggestion.map((suggest)=>
            (<div key={suggest.id}>
              <div className='d-flex mt-2'>
                <img
                  className=' dp rounded-circle'
                  src={suggest.profilePic}
                  alt='Profile Pic'
                />
                <b>{suggest.username}</b>
                <small onClick={()=>{handleFollowers(suggest.id,suggest.username)}} className='ms-auto text-primary mt-1'>Follow</small>
              </div>
            </div>))}
        </div>):
      (<div> Loding Suggestion</div>)}
    </div>
  );
}

export default Suggestion;
