import {useState,useContext,useEffect} from 'react';
import {AppContext} from '../App';
import './Contact.css';

const Contact=()=>{
  const {currentUser}=useContext(AppContext);
  const [formData,setFormData]=useState({
    name: '',
    email: '',
    message: ''
 });
  const [success,setSuccess]=useState('');

  useEffect(()=>{
    if (currentUser) {
      setFormData(prev=>({
        ...prev,
        name: currentUser.name || '',
        email: currentUser.email || ''
     }));
   }
 },[currentUser]);

  const handleChange=(e)=>{
    setFormData({...formData,[e.target.name]: e.target.value});
 };

  const handleSubmit=(e)=>{
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      return;
   }
    
    setSuccess('Thank you for reaching out! Your message has been sent successfully.');
    setFormData(prev=>({...prev,message: ''}));
    
    setTimeout(()=>setSuccess(""),5000);
 };

  return (
    <div>
      <div className="dashboard-header">
        <div>
          <h1>Contact Us</h1>
          <p>We're here to help with any questions or requests.</p>
        </div>
      </div>

      <div className="card contact-card">
        {success && <div className="success-message">{success}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input 
              type="text" 
              name="name" 
              className="form-control" 
              value={formData.name} 
              onChange={handleChange} 
              readOnly={!!currentUser?.name}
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
              readOnly={!!currentUser?.email}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Message</label>
            <textarea 
              name="message" 
              className="form-control" 
              rows="6" 
              value={formData.message} 
              onChange={handleChange} 
              placeholder="How can we help you today?"
              required
            ></textarea>
          </div>
          <button type="submit" className="btn btn-primary">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
