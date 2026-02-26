import React, { useState,useEffect } from "react";
import axios from "axios"
const Feed = () => {

  const [posts, setPosts] = useState([
    
  ]);


  useEffect(()=>{
    axios.get("http://localhost:4000/posts")
    .then((res)=>{
      console.log(res.data);
      
      setPosts(res.data.post)
    })
  },[])




  return (
    <div style={styles.container}>
      <h1>Feed</h1>

      {posts.map((post) => (
        <div key={post._id} style={styles.card}>
          <img
            src={post.image}
            alt="post"
            style={styles.image}
          />
          <p style={styles.caption}>{post.caption}</p>
        </div>
      ))}

    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "20px",
    padding: "20px",
    backgroundColor: "black",
    color: "white",
    minHeight: "100vh"
  },
  card: {
    width: "300px",
    backgroundColor: "#1f1f1f",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(255,255,255,0.1)"
  },
  image: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
    borderRadius: "8px"
  },
  caption: {
    marginTop: "10px",
    fontSize: "16px"
  }
};

export default Feed;