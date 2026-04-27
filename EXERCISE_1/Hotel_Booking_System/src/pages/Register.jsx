import {useState,useContext} from 'react';
import {Link,useNavigate} from 'react-router-dom';
import {AppContext} from '../App';
import './Register.css';

const Register=()=>{
  const [formData,setFormData]=useState({name: '',email: '',password: ''});
  const [error,setError]=useState('');
  const {registeredUsers,setRegisteredUsers}=useContext(AppContext);
  const navigate=useNavigate();

  const handleChange=(e)=>{
    setFormData({...formData,[e.target.name]: e.target.value});
 };

  const handleSubmit=(e)=>{
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      setError('Please fill in all fields.');
      return;
   }
    
    if (registeredUsers.some(user=>user.email === formData.email)) {
      setError('User with this email already exists.');
      return;
   }

    setRegisteredUsers([...registeredUsers,formData]);
    navigate('/login');
 };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Create Account</h1>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input 
              type="text" 
              name="name" 
              className="form-control" 
              value={formData.name} 
              onChange={handleChange} 
              placeholder="Dilip"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input 
              type="email" 
              name="email" 
              className="form-control" 
              value={formData.email} 
              onChange={handleChange} 
              placeholder="dilip@example.com"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input 
              type="password" 
              name="password" 
              className="form-control" 
              value={formData.password} 
              onChange={handleChange} 
              placeholder="••••••••"
            />
          </div>
          <button type="submit" className="btn btn-primary btn-block">Register</button>
        </form>
        <div className="auth-link">
          Already have an account? <Link to="/login">Login here</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
