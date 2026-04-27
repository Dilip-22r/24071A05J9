import {useState} from 'react';
import {useLocation,useNavigate,Navigate} from 'react-router-dom';
import './Booking.css';

const Booking=()=>{
  const location=useLocation();
  const navigate=useNavigate();
  const room=location.state?.room;

  const [formData,setFormData]=useState({
    checkIn: '',
    checkOut: '',
    guests: 1
});
  const [error,setError]=useState('');

  if (!room) {
    return <Navigate to="/rooms" replace />;
}

  const handleChange=(e)=>{
    setFormData({...formData,[e.target.name]: e.target.value});
};

  const calculateDays=()=>{
    if (!formData.checkIn || !formData.checkOut) return 0;
    const start=new Date(formData.checkIn);
    const end=new Date(formData.checkOut);
    const diffTime=Math.abs(end - start);
    const diffDays=Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
};

  const handleProceed=(e)=>{
    e.preventDefault();
    if (!formData.checkIn || !formData.checkOut) {
      setError('Please select check-in and check-out dates.');
      return;
  }
    
    const start=new Date(formData.checkIn);
    const end=new Date(formData.checkOut);
    if (end <= start) {
      setError('Check-out date must be after check-in date.');
      return;
  }

    const days=calculateDays();
    const totalCost=days * room.price;

    navigate('/payment',{
      state: {
        room,
        bookingDetails: formData,
        totalCost,
        days
   }
  });
};

  return (
    <div>
      <h1>Complete Your Booking</h1>
      <div className="booking-layout">
        <div className="card">
          <h2>Stay Details</h2>
          {error && <div className="error-message">{error}</div>}
          <form onSubmit={handleProceed}>
            <div className="form-group">
              <label className="form-label">Check-in Date</label>
              <input 
                type="date" 
                name="checkIn" 
                className="form-control" 
                value={formData.checkIn} 
                onChange={handleChange} 
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Check-out Date</label>
              <input 
                type="date" 
                name="checkOut" 
                className="form-control" 
                value={formData.checkOut} 
                onChange={handleChange} 
                min={formData.checkIn || new Date().toISOString().split('T')[0]}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Number of Guests</label>
              <select 
                name="guests" 
                className="form-control" 
                value={formData.guests} 
                onChange={handleChange}
              >
                {[1,2,3,4,5,6].map(num=>(
                  <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="btn btn-primary">Proceed to Payment</button>
          </form>
        </div>

        <div className="summary-card">
          <h3>Booking Summary</h3>
          <h4 className="summary-room-title">{room.name}</h4>
          <div className="summary-item">
            <span>Price per night</span>
            <span>₹{room.price}</span>
          </div>
          <div className="summary-item">
            <span>Duration</span>
            <span>{calculateDays()} nights</span>
          </div>
          <div className="summary-total">
            <span>Estimated Total</span>
            <span>₹{calculateDays() * room.price}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
