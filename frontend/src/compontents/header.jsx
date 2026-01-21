import * as React from 'react';
import { BsCart } from "react-icons/bs";
import Badge from '@mui/material/Badge';
import { styled } from '@mui/material/styles';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectcartItems } from '../redux/cartslice';


const StyledBadge = styled(Badge)(({ theme }) => ({
  '& .MuiBadge-badge': {
    right:2,
    border: `1px solid ${theme.palette.background.paper}`,
    padding: '0 4px',
  },
}));



const Navbar = () => {

const navigate = useNavigate();

const productItem = useSelector(selectcartItems);
console.log("respone", productItem);


const displaycard = () => {
  navigate('/cart')
}


  const Logout = async() => {

   try {

      const respone = await fetch("http://localhost:5000/api/userlogout");
      const result = await respone.json();
  
      if (result) {
        localStorage.clear();
        navigate('/login');
        
      }
     
    } catch (error) {
      console.log(error);    
    }
       
 }


  return (
 <>

<nav class="bg-gray-800">
 <div class="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
   <div class="relative flex h-16 items-center justify-around">
     <div class="absolute inset-y-0 left-0 flex items-center sm:hidden">
       <button type="button" class="relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white" aria-controls="mobile-menu" aria-expanded="false">
         <span class="absolute -inset-0.5"></span>
         <span class="sr-only">Open main menu</span>
         <svg class="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
           <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
         </svg>
          

         <svg class="hidden h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
           <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
       </button>
     </div>
     <div class="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
       <div class="flex flex-shrink-0 items-center">
         <img class="h-8 w-auto" src="https://tailwindui.com/img/logos/mark.svg?color=indigo&shade=500" alt="Your Company"/>
       </div>
       <div class="hidden sm:ml-6 sm:block">
         <div class="flex space-x-4">
           <a href="/" class="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white no-underline" aria-current="page">Home</a>
           <a href="#" class="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white no-underline">Categories</a>
           <a href="#" class="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white no-underline">New Arrival</a>
           <a href="/" class="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white no-underline">All Products</a>
           <a href="#" class="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white no-underline">Sale</a>
         </div>
       </div>
     </div>
  
     <div class="w-14 rounded-md hover:bg-white py-1 shadow-lg focus:outline-none">
      <a href="/login" class="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white no-underline">Login</a>
      </div>

       <button onClick={Logout} class="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white no-underline">
       Logout</button>

     <div class="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
       <button type="button" class="relative rounded-full bg-gray-800 p-1 text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800">
        <span class="absolute -inset-1.5"></span>
          <StyledBadge badgeContent={productItem.length} color="secondary">
           <BsCart size={22} onClick={displaycard}/>   
           </StyledBadge>
          </button>       
     </div>
   </div>
 </div>

 <div class="sm:hidden" id="mobile-menu">
   <div class="space-y-1 px-2 pb-3 pt-2">
     <a href="#" class="block rounded-md px-3 py-2 text-base font-normal text-gray-300 hover:bg-gray-700 hover:text-white no-underline">Dashboard</a>
     <a href="#" class="block rounded-md px-3 py-2 text-base font-normal text-gray-300 hover:bg-gray-700 hover:text-white no-underline">Team</a>
     <a href="#" class="block rounded-md px-3 py-2 text-base font-normal text-gray-300 hover:bg-gray-700 hover:text-white no-underline">Projects</a>
     <a href="#" class="block rounded-md px-3 py-2 text-base font-normal text-gray-300 hover:bg-gray-700 hover:text-white no-underline">Calendar</a>
   </div>
 </div>
 </nav>
     
 </>

  )
}




export default Navbar;







