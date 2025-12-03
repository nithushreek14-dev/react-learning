import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {

    const navigate = useNavigate()

    // function navigate() {
    //     navigate("/contact")
    // }
  return (
    <div>
      <button onClick={() => navigate("/contact")}>to contact</button>

      {/* <button >to contact</button> */}
    </div>
  )
}

export default Home
