import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import Productitem from './Productitem';

const Bestseller = () => {
    const{products}=useContext(ShopContext);
    const [bestseller,setbestseller]=useState([]);

    useEffect(()=>{
        const bestproducts= products.filter((iteam)=>(iteam.bestseller));
        setbestseller(bestproducts.slice(0,5))
    },[])

  return (
    <div className='my-10'>
      <div className='text-center text-3xl py-8'>
        <Title text1={'Best'} text2={'Sellers'}/>
        <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit beatae, tenetur sunt aliquam repellendus vitae!</p>
      </div>
        <div className='grid grid-cols-2 sm:grid-col-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
            {bestseller.map((iteam,index)=>(
                <Productitem key={index} id={iteam._id} name={iteam.name} image={iteam.image} price={iteam.price}/>
            ))}
        </div>

    </div>
  )
}

export default Bestseller;
