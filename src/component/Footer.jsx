import React from 'react'
import { assets } from '../assets/assets';

const Footer = () => {
  return (
    <div>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
        <div className=''>
            <img src={assets.logo} alt="" className='mb-5 w-32' />
            <p className='w-full md:w-2/3 text-gray-600'>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sequi ipsum odio ut unde odit autem. Assumenda alias esse repudiandae quasi.
            </p>
        </div>
        <div>
            <p className='text-xl font-medium mb-5'>COMPANY</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <i>Home</i>
                <i>About Us</i>
                <i>Delivery</i>
                <i>Privacy Policy</i>
            </ul>
        </div>
        <div>
            <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>+91 9876543210</li>
                <li>@support.email</li>
            </ul>
        </div>
      </div>
      <div>
        <hr />
        <p className='py-5 text-center text-sm'>Copyright2025@ mahi.com - All Right Reseverd</p>
      </div>
    </div>
  )
}

export default Footer;
