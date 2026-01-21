import React, { useState,useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; 
import Navbar from '../compontents/header';
import Footer from '../compontents/footer';




const Home = () => {

const [ data, setData ] = useState();
const [error, setError] = useState('');
 
const navigate = useNavigate();


const handleproducts = async() => {

    const respone = await fetch("http://localhost:5000/api/products");
    const result = await respone.json();
    
    if(!respone.ok){
    console.log(result.error);  
    setError(result.error);
    }
    if(respone.ok){
     console.log(result);   
    setData(result);
    }  
 }


 

useEffect(() => {
 handleproducts();
},[])


  return (
    <>
    <Navbar />
    
  <div className='container my-2'>
    <h2 className='text-center'>All Products</h2>
    <div className='row'>
     {data?.map((ele) => (
      <div key={ele._id} className='col-4 '>
       <div className="card">
        <div className="card-body">
        <img src={ele.image} alt='laptop' width="70%"/>
          <h5 className="card-title">{ele.title}</h5>
          <h6 className="card-subtitle mb-2 text-muted">{ele.category}</h6>
           <h6 className="card-subtitle mb-2 text-muted">{ele.brand}</h6>
            <h6 className="card-subtitle mb-2 text-muted">{ele.description}</h6>
             <p className="text-muted">$.{ele.price}</p>
            <button type="button" class="btn btn-danger" 
             onClick={() => navigate(`/productdetail/${ele._id}`)}>Add To Card</button>
            


        </div>
      </div>
     </div>          
     ))}
       </div>
     </div>
     
     <Footer />
    
  </>

  )
}





export default Home;

