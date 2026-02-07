import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { assets, products } from '../assets/assets';
import RelatedProducts from '../component/RelatedProducts';

const Product = () => {
  const {productId} = useParams();
  const {Products,currency,addtoCart} =useContext(ShopContext);
  const [ProductData,setProductData]=useState(false);
  const[image,setimage]=useState();
  const[size,setsize]=useState('')


      const fetchProductData =async ()=>{
        products.map((iteam)=>{
          if (iteam._id === productId) {
            setProductData(iteam)
            setimage(iteam.image[0])
            return null;
          }
        })
      }

      useEffect(()=>{
        fetchProductData();
      },[productId,products])

  return ProductData ? (
    <div className='border-t-2 pt-10 transition-opacity ease-in-out duration-500 opacity-100'>
      {/* Product-data */}
      <div className=' flex gap-12 sm:gap-12 flex-col sm:flex-row'>
        {/* Product-imag */}
        <div className='flex-1 flex flex-col sm:flex-row gap-3'>
           <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full'>
            {
              ProductData.image.map((iteam,index)=>(
                <img onClick={()=>setimage(iteam)} src={iteam} key={index}  className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer' alt="" />
              ))
            }
          </div>
          <div className='w-full sm:w-[80%]'>
              <img className='w-full h-auto' src={image} alt="" />
          </div>
        </div>
        {/* ------Product-Info------ */}
        <div className=' flex-1 '>
            <h1 className='font-medium text-2xl mt-2'>{ProductData.name}</h1>
            <div className='flex items-center gap-1 mt-2'>
              <img src={assets.star_icon} alt="" className="w-3 5" />
              <img src={assets.star_icon} alt="" className="w-3 5" />
              <img src={assets.star_icon} alt="" className="w-3 5" />
              <img src={assets.star_icon} alt="" className="w-3 5" />
              <img src={assets.star_dull_icon} alt="" className="w-3 5" />
              <p className='pl-2'>(122)</p>
            </div>
            <p className='mt-5 text-3xl font-medium'>{currency}{ProductData.price}</p>
            <p className='mt-5 text-gray-500 md:w-4/5'>{ProductData.description}</p>
            <div className='flex flex-col gap-4 my-8'>
              <p>Select Size</p>
              <div className=' flex gap-2'>
                {ProductData.sizes.map((iteam,index)=>(
                  <button onClick={()=>setsize(iteam)} className={`border py-2 px-4 bg-gray-100 ${iteam === size? 'border-orange-500':''}`} key={index}>{iteam}</button>
                ))}
              </div>
            </div>
            <button onClick={()=>addtoCart(ProductData._id,size)} className='bg-black text-white px-8 py-3 text-sm active:bg-gray-700'>ADD TO CART</button>
            <hr className='mt-8 sm:w-4/5' />
            <div className='text-sm text-gray-500 mt-5 flex flex-col gap-1'>
                <p>100% Originan Product.</p>
                <p>Cash on delivery is available on this Product.</p>
                <p>Easy return and exchange policy within 7 Days.</p>
            </div>
        </div>
      </div>
      {/* Review-section */}
      <div className='mt-20'>
        <div className='flex'>
          <b className='border px-5 py-3 text-sm'>Description</b>
          <p className='border px-5 py-3 text-sm'>Reviews(122)</p>
        </div>
        <div className='flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500'>
          <p> Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nihil aliquam eligendi quos minus! Doloribus harum expedita recusandae suscipit. Eveniet, expedita.</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti temporibus aliquid accusamus perspiciatis alias atque impedit nam!</p>
        </div>
      </div>
      {/* display-reletive-product */}
      <RelatedProducts category={ProductData.category} subcategory={ProductData.subcategory}/> 
    </div>
  ):<div className='opacity-0'></div>
}

export default Product;
