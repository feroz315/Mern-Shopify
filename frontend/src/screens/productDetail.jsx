import React, { useState, useEffect  } from 'react';
import { useParams } from 'react-router-dom'; 
import Navbar from '../compontents/header';
import Footer from '../compontents/footer';
import { useDispatch } from 'react-redux';
import { addMyCart } from '../redux/cartslice';



const ProductDetail = () => {

const [ data, setData ] = useState();
const [ error, setError ] = useState('');

const { id } = useParams();
const  dispatch = useDispatch();


const AddItems = () => {
  dispatch(addMyCart({...data})),
  console.log("data", data )
  
 }


 const getSingleProduct = async () => {

 try {
  const respone = await fetch(`http://localhost:5000/api/product/${id}`);
  const result = await respone.json();

 if(!respone.ok){
  setError(result.error);
 }

 if(respone.ok){
  console.log(result);
  setData(result);
 }
} catch (error) {
  console.log(error);
}

}  



useEffect(() => {
getSingleProduct();
},[])



return (
  <>

<Navbar />

<div className='container my-2'>
<h2 className='text-center'>Product Details</h2>
<div className='row'>
  <div className='col-4'>
   <div className="card">
    <div className="card-body">
    <img src={data?.image} alt='laptop' width="70%"/>
      <h5 className="card-title">{data?.title}</h5>
      <h6 className="card-subtitle mb-2 text-muted">{data?.category}</h6>
       <h6 className="card-subtitle mb-2 text-muted">{data?.brand}</h6>
        <h6 className="card-subtitle mb-2 text-muted">{data?.description}</h6>
         <p className="text-muted">$.{data?.price}</p>
        <button type="button" class="btn btn-danger" 
         onClick={AddItems}>Add To Card</button>
  
  </div>
 </div>          
   </div>
 </div>
 </div>
 
 
   <Footer />    
    
    </>
  )
}





export default ProductDetail;

