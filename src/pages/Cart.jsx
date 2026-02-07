import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from '../component/Title';
import { assets } from '../assets/assets';
import CartTotal from '../component/CartTotal';

const Cart = () => {

  const { products, currency,cartIteams,updateQuantity,navigate} = useContext(ShopContext);

  const [cartData,setCartData]=useState([]);



  useEffect(()=>{

    const tempData =[];
    for(const iteams in cartIteams){
      for( const iteam in cartIteams[iteams]){
        if (cartIteams[iteams][iteam]>0) {
          tempData.push({
            _id:iteams,size:iteam,quantity:cartIteams[iteams][iteam]
            
          })
        }
      }
    }
    setCartData(tempData);

  },[cartIteams])

  return (
    <div className='border-t pt-14'>
        <div className='text-2xl mb-3'>
          <Title text1={'YOUR'} text2={"CART"}/>
        </div>
        <div className=''>
          {
            cartData.map((iteam,index)=>{
              const ProductData = products.find((product)=> product._id === iteam._id)

              return(
                <div key={index} className='py-4 border-t border-b text-gray-700 grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols[4fr_2fr_0.5fr] items-center gap-4'>
                    <div className='flex items-start gap-6'>
                      <img className='w-16 sm:w-20' src={ProductData.image[0]} alt="" />
                      <div>
                        <p className='text-xl sm:text-lg font-medium'>{ProductData.name}</p>
                        <div className='flex items-center gap-5 mt-2'>
                          <p>{currency}{ProductData.price}</p>
                          <p className='px-2 sm:px-3 sm:py-1 border bg-slate-50'>{iteam.size}</p>
                        </div>
                      </div>
                    </div>
                    <input onChange={(e)=> e.target.value === '' || e.target.value === '0' ? null : updateQuantity(iteam._id,iteam.size,Number(e.target.value))} className='border mx-w-10 sm:max-w-20 px-1 sm:px-2 py-1' type="number" min={1} defaultValue={iteam.quantity} />
                    <img onClick={()=>updateQuantity(iteam._id,iteam.size,0)} className='w-4 mr-4 sm:w-5 cursor-pointer' src={assets.bin_icon} alt="" />
                    
                </div>
              )

            })
          }
        </div>
          <div className='flex justify-end my-20'>
            <div className='w-full sm:w-[450px]'>
              <CartTotal/>
              <div className='w-full text-end'>
                <button onClick={()=>navigate('/Placeorder')} className='bg-black text-white text-sm my-8 px-8 py-3 '>PROCEED TO CHECKOUT</button>
              </div>
            </div>
          </div>

    </div>
  );
};

export default Cart;
