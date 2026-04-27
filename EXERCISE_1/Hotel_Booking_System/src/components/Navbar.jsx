import {useContext} from 'react';
import {NavLink,useNavigate,Link} from 'react-router-dom';
import {AppContext} from '../App';
import './Navbar.css';

const Navbar=()=>{
  const {currentUser,setCurrentUser}=useContext(AppContext);
  const navigate=useNavigate();

  const handleLogout=()=>{
    setCurrentUser(null);
    navigate('/login');
 };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" className="navbar-brand-link">
          <span>S</span>itara
        </Link>
      </div>
      {currentUser && (
      <div className="navbar-links">
        <NavLink to="/rooms" className={({isActive})=>isActive ? 'navbar-link active' : 'navbar-link'}>
          Rooms
        </NavLink>
        <NavLink to="/my-bookings" className={({isActive})=>isActive ? 'navbar-link active' : 'navbar-link'}>
          My Bookings
        </NavLink>
        <NavLink to="/payment" className={({isActive})=>isActive ? 'navbar-link active' : 'navbar-link'}>
          Payment
        </NavLink>
        <NavLink to="/contact" className={({isActive})=>isActive ? 'navbar-link active' : 'navbar-link'}>
          Contact
        </NavLink>
        <button onClick={handleLogout} className="btn btn-outline logout-btn">
          Logout
        </button>
      </div>
      )}
    </nav>
  );
};

export default Navbar;
