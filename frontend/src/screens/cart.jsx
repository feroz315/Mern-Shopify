
import React from 'react';
import Navbar from '../compontents/header';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectcartItems } from '../redux/cartslice';



export default function CartScreen() {

const CardItem = useSelector(selectcartItems);

const navigate = useNavigate();

  const gobackhome = () => {
    navigate('/')
  } 


  return (
    <>

   <Navbar />

    <div className='container my-2'>
    <h2 className='text-center'>Your Cart</h2>
    <div className='row'>
     {CardItem?.map((ele) => (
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
             onClick={() => navigate('/checkout')}>Check out</button>
            


        </div>
      </div>
     </div>          
     ))}
       </div>
     </div>
     
      
    </>
  );
}