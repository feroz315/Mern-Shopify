import React from 'react'
import { useNavigate } from 'react-router-dom';



const Logout = async() => {
  
  
const navigate = useNavigate();


  const respone = await fetch("http://localhost:5000/api/userlogout");
  const result = await respone.json();

  if (result.ok) {
    navigate("/");
  }

  
    return (

    
    <div>logout</div>
  )
}



export default Logout;