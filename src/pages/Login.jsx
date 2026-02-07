import React, { useState } from 'react'

const Login = () => {

  const[currentState,setCurrentState] = useState('Login')

    const onSubmitHandler = async (event)=>{
        event.preventDefault();
    }
  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col items-center w-[90%] sm:mx-w-96 mt-14 gap-4 text-gray-800'>
      <div className='inline-flex items-center mb-2 mt-10'>
        <p className='prata-regular text-3xl'>{currentState}</p>
        <hr  className='border-none h-[1.5px] w-8 bg-gray-800'/>
      </div>
      {currentState === 'Login' ? '' :<input type="text" className='w-[420px] px-3 py-2 border border-gray-800' placeholder='Name' required/>}
      <input type="email" className='w-[420px] px-3 py-2 border border-gray-800' placeholder='Email' required/>
      <input type="Password" className='w-[420px] px-3 py-2 border border-gray-800' placeholder='Password' required/>
      <div className='w-[560px] flex justify-around text-sm mt-[-8px]'>
        <p className='cursor-pointer '>Forgot your Password ?</p>{
          currentState === 'Login'
          ? <p onClick={()=>setCurrentState('Sing up')} className='cursor-pointer'>Create Account</p>
          : <p onClick={()=>setCurrentState('Login')} className='cursor-pointer'>Login Here</p>
        }
      </div>
      <button className='bg-black text-white font-light px-8 py-2 mt-4'>{currentState === 'Login ' ? 'Sing In' : 'Sing up '}</button>
    </form>
  )
}

export default Login;
