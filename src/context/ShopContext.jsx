import React, { createContext, useEffect, useState } from "react";
import { products } from "../assets/assets";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export const ShopContext = createContext(); // ✅ Export the context

const ShopContextProvider = (props) => {
  const currency = "₹";
  const delivery_fee = 10;
  const [search,Setsearch]=useState('');
  const[showsearch,setShowSearch]=useState()
  const[cartIteams,setCartIteam]=useState({});
  const navigate =useNavigate();


const addtoCart = async (iteamId,size) =>{

        if (!size) {
          toast.error('Select-product-size ');
          return
        }



      let cartData  = structuredClone(cartIteams);


      if (cartData[iteamId]) {
        if (cartData[iteamId][size]) {
          cartData[iteamId][size]+= 1;
        }
        else{
          cartData[iteamId][size]=1;
        }
      }
      else{
        cartData[iteamId] = {};
        cartData[iteamId][size] = 1;
      }
      setCartIteam(cartData);

}


    const getCartCount =()=>{
      let totalCount =0;
      for(const iteams in cartIteams){
        for( const iteam in cartIteams[iteams])
          try {
              if (cartIteams[iteams][iteam]>0) {
                totalCount += cartIteams[iteams][iteam];
              }
          } catch (error) {
            
          }
      }
      return totalCount;
    }

    const updateQuantity = async (iteamId, size, quantity) => {
  let cartData = structuredClone(cartIteams);

  if (!cartData[iteamId]) {
    cartData[iteamId] = {};
  }

  if (quantity <= 0) {
    // remove item if quantity is zero or negative
    delete cartData[iteamId][size];
    if (Object.keys(cartData[iteamId]).length === 0) {
      delete cartData[iteamId]; // remove whole product if no sizes left
    }
  } else {
    cartData[iteamId][size] = quantity;
  }

  setCartIteam(cartData);
};

   const getCartAmount =  () => {
    let totalAmount = 0;
    for( const iteams in cartIteams){
      let itemInfo = products.find((product)=> product._id === iteams);
      for(const iteam in cartIteams[iteams]){
        try {
          if (cartIteams[iteams][iteam] > 0) {
            totalAmount += itemInfo.price * cartIteams[iteams][iteam]
          }
        } catch (error) {
          
        }
      }
    }
    return totalAmount;
   }

  const value = { products, currency, delivery_fee,search,Setsearch,showsearch,setShowSearch,cartIteams,
    addtoCart,getCartCount,updateQuantity,getCartAmount,navigate };

  return (
    <ShopContext.Provider value={value}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider; // ✅ Default export for the provider
