import React, { useEffect, useState } from "react";
import axios from 'axios'

// const ApiCall = () => {

//     const [userData, setUserData] = useState([])

//     async function fechUsers() {

//         try {
//            const response = await axios.get("https://jsonplaceholder.typicode.com/users")
//             console.log(response)
//             setUserData(response.data)
//         } catch (error) {
//             console.log(error)
//         }}
//         console.log(userData)


//         useEffect(() => {
//             fechUsers()
//         }, [])






const ApiCall = () => {

  const [posts, setPosts] = useState([])

  async function fetchPosts() {
    try {
      const response = await axios.get("https://jsonplaceholder.typicode.com/posts")
      console.log(response)
      setPosts(response.data)
    } catch (error) {
      console.log("Error fetching posts:", error)
    }
  }

  
  useEffect(() => {
    fetchPosts()
  }, [])


  const styles = {
  container: {
    width: '80%',
    margin: '30px auto',
    fontFamily: 'Arial, sans-serif',
  },
  heading: {
    textAlign: 'center',
    color: 'green',
    marginBottom: '20px',
  },
  card: {
    backgroundColor: '#CDDC39',
    border: '1px solid ',
    borderRadius: '10px',
    padding: '15px 20px',
    marginBottom: '15px',
    
  },
  title: {
    fontSize: '18px',
    color: 'blue',
    marginBottom: '8px',
  },
  body: {
    fontSize: '15px',
    color: 'grey',
  }
}


  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>  Posts</h1>

      {posts.map((post) => (
        <div key={post.id} style={styles.card}>
          <h3 style={styles.title}>{post.title}</h3>
          <p style={styles.body}>{post.body}</p>
        </div>
      ))}
    </div>
  )
}


export default ApiCall