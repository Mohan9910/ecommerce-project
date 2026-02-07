import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';
import Productitem from './Productitem';

const RelatedProducts = ({category,subcategory}) => {

    const {products}=useContext(ShopContext);
    const[related,setrelated]=useState([]);

    useEffect(()=>{
        if (products.length >0) {
           let productsCopy = products.slice(); 

            productsCopy =productsCopy.filter((iteam)=>category === iteam.category);
             productsCopy =productsCopy.filter((iteam)=>subcategory === iteam.subcategory);
             setrelated(productsCopy.slice(0,5));

        }
    },[products])

  return (
    <div className='my-24'>
      <div className='text-center text-3xl py-2'>
        <Title text1={'RELATED'} text2={'PRODUCTS'}/>
      </div>
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
        {related.map((iteam,index)=>(
            <Productitem key={index} id={iteam._id} name={iteam.name} image={iteam.image} price={iteam.price}/>
        ))}
      </div>
    </div>
  )
}

export default RelatedProducts;
