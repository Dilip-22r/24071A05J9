import {useState,useContext} from 'react';
import {Link,useNavigate} from 'react-router-dom';
import {AppContext} from '../App';
import './Login.css';

const Login=()=>{
  const [formData,setFormData]=useState({email: '',password: ''});
  const [error,setError]=useState('');
  const {registeredUsers,setCurrentUser}=useContext(AppContext);
  const navigate=useNavigate();

  const handleChange=(e)=>{
    setFormData({...formData,[e.target.name]: e.target.value});
 };

  const handleSubmit=(e)=>{
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields.');
      return;
   }

    const user=registeredUsers.find(
      u=>u.email === formData.email && u.password === formData.password
    );

    if (user) {
      setCurrentUser(user);
      navigate('/rooms');
  }else {
      setError('Invalid email or password. Please register if you do not have an account.');
   }
 };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Welcome Back</h1>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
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
          <button type="submit" className="btn btn-primary btn-block">Login</button>
        </form>
        <div className="auth-link">
          Don't have an account? <Link to="/register">Create one</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
