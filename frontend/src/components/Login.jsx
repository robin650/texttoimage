import React, { useContext, useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
const Login = () => {

    const [state,setState] =useState('login')
     const {setShowLogin,backend_url,setToken,setUser} =useContext(AppContext)

     const [name,setName] =useState("")
     const [email,setEmail]=useState("")
     const [password,setPassword]=useState("")
    

    const onSubmitHandler =async (e)=>{
      e.preventDefault();
      try {
        if(state ==='login'){
          const {data}=await axios.post(backend_url + '/api/user/login',{email,password})
          

          if(data.success){
                setToken(data.token)
                setUser(data.user)
                localStorage.setItem('token',data.token)
                setShowLogin(false)
          }
          else{
            toast.error(data.message)
          }
        }else{
          const {data}=await axios.post(backend_url + '/api/user/register',{name,email,password})
          

          if(data.success){
                setToken(data.token)
                setUser(data.user)
                localStorage.setItem('token',data.token)
                setShowLogin(false)
          }
          else{
            toast.error(data.message)
          }
        }
      } catch (error) {
        toast.error(data.message)

      }
    }


    useEffect(()=>{
        document.body.style.overflow='hidden'

        return ()=>{
            document.body.style.overflow ='unset';
        }
    },[])
  return (
    <div className="fixed inset-0 z-10 bg-black/30 backdrop-blur-sm flex items-center justify-center">

      <form onSubmit={onSubmitHandler}
        autoComplete="off"
        className="relative bg-white w-[380px] p-8 rounded-2xl text-slate-500 shadow-lg"
      >

        {/* Dummy inputs to block browser autofill */}
        <input type="text" name="fakeuser" autoComplete="username" hidden />
        <input type="password" name="fakepass" autoComplete="new-password" hidden />

        

        {/* Heading */}
        <h1 className="text-2xl font-semibold text-center text-neutral-700">
          {state}
        </h1>
        <p className="text-sm text-center mt-1 mb-6">
          Welcome back! Please sign in to continue
        </p>

        {/* Full Name */}
        { state!=='login' && <div className="flex items-center gap-3 border rounded-full px-5 py-2 mb-4">
          <img src={assets.profile_icon} alt="" className="w-4" />
          <input
          onChange={(e)=>setName(e.target.value)}
            value={name}
            type="text"
            name="fullname"
            autoComplete="off"
            placeholder="Full Name"
            className="w-full outline-none text-sm"
            required
          />
        </div>
        }
        {/* Email */}
        <div className="flex items-center gap-3 border rounded-full px-5 py-2 mb-4">
          <img src={assets.email_icon} alt="" className="w-4" />
          <input
          onChange={(e)=>setEmail(e.target.value)}
          value={email}
            type="email"
            name="email"
            autoComplete="username"
            placeholder="Email id"
            className="w-full outline-none text-sm"
            required
          />
        </div>

        {/* Password */}
        <div className="flex items-center gap-3 border rounded-full px-5 py-2 mb-3">
          <img src={assets.lock_icon} alt="" className="w-4" />
          <input
          onChange={(e)=>setPassword(e.target.value)}
          value={password}
            type="password"
            name="password"
            autoComplete="new-password"
            placeholder="Password"
            className="w-full outline-none text-sm"
            required
          />
        </div>

        {/* Forgot Password */}
        <p className="text-sm text-blue-600 text-left mb-5 cursor-pointer">
          Forgot password?
        </p>

        {/* Button */}
        <button className="w-full bg-blue-600 hover:bg-blue-700 transition text-white py-2 rounded-full text-sm font-medium">
          {state==='login' ? 'login' :'create account'}
        </button>

        {/* Bottom Links */}
        {state ==='login'?<p className="mt-5 text-sm text-center">
          Don't have an account? {" "}
          <span className="text-blue-600 cursor-pointer" onClick={()=>setState('Signup')}>Sign-up</span>
        </p>
         :
        <p className="mt-2 text-sm text-center">
          Already have an account?{" "}
          <span className="text-blue-600 cursor-pointer" 
          onClick={()=>setState('login')}>Login</span>
        </p>
       }
       <img onClick={()=>setShowLogin(false)} src={assets.cross_icon} alt="" 
       className='absolute top-5 right-5 cursor-pointer' />
      </form>
    </div>
  )
}

export default Login
