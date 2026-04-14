import React, { useEffect } from 'react'
import NavBar from './NavBar'
import { Outlet } from 'react-router-dom'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { addUser } from '../utilis/userSlice'
import { useNavigate } from 'react-router-dom'

const Body = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userData = useSelector((store) => store.user)
  const fetchUser =async () => {
try {
      const res = await axios.get('http://localhost:7000/profile/view',{withCredentials: true})
      dispatch(addUser(res.data));
} catch (err) {
  navigate('/login')
  console.error(err)
}
  }

  useEffect(() => {
    if(!userData){
        fetchUser();
    }
  }, [] )
  return (
  <>
  <NavBar/>
  <Outlet/>
  </>
  )
}

export default Body