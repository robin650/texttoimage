import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext'
import {useNavigate} from 'react-router-dom'

const Header = () => {
  const {user,setShowLogin} =useContext(AppContext)
  const navigate =useNavigate()
  const onClickHandler =() =>{
       if(user){
           navigate('/result')
       }
       else{
        setShowLogin(true)
       }
  }
  return (
  <div className='flex flex-col items-center justify-center my-20 text-center'>
  <div className='inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-6 py-1 text-stone-500'>

    <p>Buy Text To image generator</p>
    <img src={assets.star_icon} alt="" />
  </div>

  <h1 className="mx-auto mt-10 text-center text-3xl font-semibold leading-tight text-gray-800 sm:text-4xl md:text-5xl">
  Turn Text into <span className="font-bold text-blue-400">Images</span>
  <br />
  in Seconds
</h1>
  <p className='mx-auto mt-5 max-w-xl text-center font-bold'>
    Unleash your creativity with Ai .Turn your imagination into visual art in seconds-just typr ,watch the magic happen
  </p>

  <button onClick={onClickHandler} className='mt-8 flex w-auto items-center gap-2 rounded-full bg-black px-12 py-2.5 text-white sm:text-lg'>
    Generate Image
    <img className='h-6' src={assets.star_group} alt=""/>
  </button>

  <div className='mt-16 flex flex-wrap justify-center gap-3'>
    {Array(6).fill('').map((item,index)=>(
      <img
        className='cursor-pointer rounded transition-all duration-300 hover:scale-105 max-sm:w-10'
        src={index%2===0 ? assets.sample_img_1 : assets.sample_img_2}
        alt=""
        key={index}
        width={70}
      />
    ))}
  </div>

  <p className='mt-2 text-neutral-600'>Generated images from imagify</p>
</div>

  )
}

export default Header