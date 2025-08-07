import React, { useEffect, useState } from "react";

function Posts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/posts")
      .then((data) => data.json())
      .then((data) => setPosts(data))
      .catch((error) => console.log(error));
  }, []);

  return (
    <div>
      {posts.length > 0 ? (
        <div>
          {posts.map((post) => (
            <div key={post.id}>
              <div className='d-flex'>
                <img
                  className=' dp rounded-circle'
                  src={post.user.profilePic}
                  alt='Profile Pic'
                />
                <h5>{post.user.username}</h5>
              </div>
              <img className='dp-img' src={post.image} alt='Post' />
              <div>
                <i className='bi bi-heart'></i>
                <i className='bi bi-chat'></i>
                <i className='bi bi-send'></i>
              </div>
              <div>
                <b> {post.likes} Likes</b>
              </div>
              <div className='d-flex align-items-center' style={ {marginBottom: " 10px"}}>
                <b>{post.user.username}</b>
                <span style={{ marginLeft: "10px" }}>{post.caption}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div> Loding Posts </div>
      )}
    </div>
  );
}

export default Posts;
