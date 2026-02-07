import React, { useContext, useState } from 'react';
import { assets } from '../assets/assets';
import { Link, NavLink } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';

const Navbar = () => {
    const[visible,setvisible]=useState(false);
    const{setShowSearch,getCartCount} =useContext(ShopContext)
  return (
    <div className='flex items-center justify-between py-5 font-medium'>
      <Link to='/'><img src={assets.logo} alt="logo" className="h-10" /></Link>
      
      <ul className='hidden sm:flex flex-row gap-5 text-sm text-gray-700 '>
        <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
              'flex flex-col items-center gap-1 ' + (isActive ? 'text-black font-semibold' : '')
            }
          >
            <p>Home</p>
            <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/Colection"
            className={({ isActive }) =>
              'flex flex-col items-center gap-1 ' + (isActive ? 'text-black font-semibold' : '')
            }
          >
            <p>Collection</p>
            <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/About"
            className={({ isActive }) =>
              'flex flex-col items-center gap-1 ' + (isActive ? 'text-black font-semibold' : '')
            }
          >
            <p>About</p>
            <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/Contact"
            className={({ isActive }) =>
              'flex flex-col items-center gap-1 ' + (isActive ? 'text-black font-semibold' : '')
            }
          >
            <p>Contact</p>
            <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden'  />
          </NavLink>
        </li>
      </ul>
      <div className='flex items-center gap-6'>
  {/* Search Icon */}
  <img onClick={()=>setShowSearch(true)} src={assets.search_icon} className='w-5 cursor-pointer' alt="search" />

  {/* Profile + Dropdown */}
  <div className='relative group'>
    <Link to='/Login'><img src={assets.profile_icon} className='w-5 cursor-pointer' alt="profile" /></Link>
    
    {/* Dropdown menu */}
    <div className='absolute right-0 pt-4 hidden group-hover:block'>
      <div className='flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded'>
        <p className='cursor-pointer hover:text-black'>My Profile</p>
        <p className='cursor-pointer hover:text-black'>Order</p>
        <p className='cursor-pointer hover:text-black'>Log Out</p>
      </div>
    </div>
  </div>
  <Link to='/Cart' className='relative'>
            <img src={assets.cart_icon} alt="" className='w-5 min-w-5' />
            <p className='absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[-8px]'>{getCartCount()}</p>
  </Link>
  <img onClick={()=>setvisible(true)} src={assets.menu_icon} alt="" className='w-5 cursor-pointer sm:hidden' />
</div>
        <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible?'w-full':'w-0'}`}>
            <div className='flex flex-col text-gray-600'>
                <div onClick={()=>setvisible(false)} className='flex items-center gap-4 p-3 cursor-pointer'>
                    <img className='h4 rotate-180' src={assets.dropdown_icon} alt="" />
                    <p>Back</p>
                </div>
                <NavLink className='py-2 pl-6 border' onClick={()=>setvisible(false)} to='/'>Home</NavLink>
                <NavLink className='py-2 pl-6 border' onClick={()=>setvisible(false)} to='/Colection'>Collection</NavLink>
                <NavLink className='py-2 pl-6 border' onClick={()=>setvisible(false)} to='/About'>About</NavLink>
                <NavLink className='py-2 pl-6 border' onClick={()=>setvisible(false)} to='/Contact'>Contact</NavLink>
            </div>
        </div>
    </div>
  );
};

export default Navbar;
