import React from 'react'
import { useState } from 'react';
import axios from 'axios';
import { addUser } from '../utilis/userSlice';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const Login = () => {
   
  const[email,setEmail] = useState("");
  const[password,setPassword] = useState("");
  const [error,setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handlelogin =  async() => {
  try {
     const res = await axios.post('http://localhost:7000/login',{
      email,
      password
    },{
      withCredentials: true
    }); 
    
    dispatch(addUser(res.data));
    navigate("/")
  } catch (err) {
    setError(err.response.data.message);
    console.error(err);
  }
  }

  return (
<div className='flex justify-center my-20'>
 <div className="card bg-base-200 w-96 shadow-sm">
  <div className="card-body">
    <h2 className="card-title justify-center">Login</h2>
    <div>
      <label className='form-control w-full max-w-xs py-4'>
        <div className='label'>
          <span className="label-text">Email ID</span>
        </div>
        <input
         type="text" 
         value={email} 
         onChange={(e) => setEmail(e.target.value)} 
         className="input input-bordered w-full max-w-xs" />
      </label>
       <label className='form-control w-full max-w-xs py-4'>
        <div className='label'>
          <span className="label-text">Password</span>
        </div>
        <input 
        type="password" 
        value={password} 
        onChange={(e) => setPassword(e.target.value)} 
        className="input input-bordered w-full max-w-xs" />
      </label>
    </div>
    <p className='text-red-500'>{error} </p>
    <div className="card-actions justify-center">
      
      <button className="btn btn-primary" onClick={handlelogin} >Login</button>
    </div>
  </div>
</div>
</div>
  )
}

export default Login