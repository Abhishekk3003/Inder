import axios from 'axios';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { removeUser } from '../utilis/userSlice';
import { useNavigate } from 'react-router-dom';

const NavBar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
   
  
  const handleLogout = async () => {
    try {
       await axios.post('http://localhost:7000/logout',  {withCredentials: true})
      dispatch(removeUser());
      navigate('/login')
    } catch (err) {
      console.error(err);
      
    }
  }



  return (
<div className="navbar bg-base-200 shadow-sm">
  <div className="flex-1">
    <Link to="/" className="btn btn-ghost text-xl"> 👩‍🦰 DevTinder</Link>
  </div>
  <div className="flex gap-2">
    
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        <div className="w-10 rounded-full">
          <img
            alt="Tailwind CSS Navbar component"
            src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
        </div>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li>
          <Link to="/profile" className="justify-between">
            Profile
            <span className="badge">New</span>
          </Link>
        </li>
        <li><Link to="/settings">Settings</Link></li>
        <li><a href="/login" onClick={handleLogout}>Logout</a></li>
      </ul>
    </div>
  </div>
</div>
    
  )
}



export default NavBar;