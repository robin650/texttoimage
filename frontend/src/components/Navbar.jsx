import React, { useContext } from 'react'
import {assets} from '../assets/assets'
import { Link, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
const Navbar = () => {

    const navigate =useNavigate()

    const {user,setShowLogin,logout,credit} =useContext(AppContext)

  return (
    <div className='flex items-center justify-between py-4'>
        <Link to='/'><img 
    className='w-28 sm:w-32 lg:w-40' 
    src={assets.logo} alt="" /></Link>
    <div>
        {
        user?
        // if  user is logged in this will be shown
         <div className='flex items-center gap-2 '>
            <button onClick={()=>navigate('/buy')} className='flex items-center gap-2 bg-blue-100 px-4 py-1.5 rounded-full hover:scale-105 transition-all duration-700 '>
                <img src={assets.credit_star} alt="" />
                <p className='text-s font-medium text-gray-600 '>credit left:{credit}</p>
            </button>
            <p className='text-gray-600 pl-4'>{user.name}</p>
            <div className='relative group '>
                <img src={assets.profile_icon} className='w-10 drop-shadow' alt=""/>
                <div className='absolute  hidden group-hover:block top-0 right-0 z-10 text-black rounded pt-12 '>
                    <ul className='list-none m-0 p-2 bg-white rounded-md border text-sm'>
                        <li onClick={logout} className='py-1 px-2 cursor-pointer pr-10'>Logout</li>
                    </ul>
                     
                </div>
            </div>
         </div>
         // if user is not login 
        :
        <div className='flex items-center gap-2 sm:gap-5'>
            <p onClick={()=>navigate('/buy')} className='cursor-pointer'>Pricing</p>
            <button  onClick={()=>setShowLogin(true)} className='bg-zinc-800 text-white px-7 py-2 text-small rounded-full'>Login</button>
        </div>
         }
        
    </div>
    </div>
  )
}

export default Navbar