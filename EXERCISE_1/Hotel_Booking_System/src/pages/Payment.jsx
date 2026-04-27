import {useState,useContext} from 'react';
import {useLocation,useNavigate,Navigate} from 'react-router-dom';
import {AppContext} from '../App';
import './Payment.css';

const Payment=()=>{
  const location=useLocation();
  const navigate=useNavigate();
  const {setMyBookings,myBookings}=useContext(AppContext);
  
  const room=location.state?.room;
  const bookingDetails=location.state?.bookingDetails;
  const totalCost=location.state?.totalCost;
  const days=location.state?.days;

  const [formData,setFormData]=useState({
    cardNumber: '',
    expiry: '',
    cvv: '',
    cardName: ''
 });
  const [error,setError]=useState('');

  if (!room || !bookingDetails) {
    return (
      <div className="card empty-state-card">
        <h2 className="empty-state-title">No Active Payment</h2>
        <p className="empty-state-desc">You don't have any pending payments. Please select a room to book first.</p>
        <button className="btn btn-primary" onClick={() => navigate('/rooms')}>Browse Rooms</button>
      </div>
    );
 }

  const handleChange=(e)=>{
    setFormData({...formData,[e.target.name]: e.target.value});
 };

  const handlePayment=(e)=>{
    e.preventDefault();
    if (!formData.cardNumber || !formData.expiry || !formData.cvv || !formData.cardName) {
      setError('Please fill in all payment details.');
      return;
   }

    const newBooking={
      id: Date.now(),
      room,
      ...bookingDetails,
      totalCost,
      days,
      bookingDate: new Date().toISOString(),
      status: 'Confirmed'
   };

    setMyBookings([...myBookings,newBooking]);
    navigate('/my-bookings',{state: {success: true}});
 };

  return (
    <div>
      <h1>Payment Details</h1>
      <div className="booking-layout">
        <div className="card">
          <h2>Credit Card Information</h2>
          {error && <div className="error-message">{error}</div>}
          <form onSubmit={handlePayment}>
            <div className="form-group">
              <label className="form-label">Name on Card</label>
              <input 
                type="text" 
                name="cardName" 
                className="form-control" 
                value={formData.cardName} 
                onChange={handleChange} 
                placeholder="Dilip"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Card Number</label>
              <input 
                type="text" 
                name="cardNumber" 
                className="form-control" 
                value={formData.cardNumber} 
                onChange={handleChange} 
                placeholder="0000 0000 0000 0000"
                maxLength="16"
              />
            </div>
            <div className="grid-2-col">
              <div className="form-group">
                <label className="form-label">Expiry Date</label>
                <input 
                  type="text" 
                  name="expiry" 
                  className="form-control" 
                  value={formData.expiry} 
                  onChange={handleChange} 
                  placeholder="MM/YY"
                  maxLength="5"
                />
              </div>
              <div className="form-group">
                <label className="form-label">CVV</label>
                <input 
                  type="password" 
                  name="cvv" 
                  className="form-control" 
                  value={formData.cvv} 
                  onChange={handleChange} 
                  placeholder="123"
                  maxLength="3"
                />
              </div>
            </div>
            <button type="submit" className="btn btn-primary w-100 mt-1">
              Pay Now (₹{totalCost})
            </button>
          </form>
        </div>

        <div className="summary-card">
          <h3>Order Summary</h3>
          <h4 className="summary-room-title">{room.name}</h4>
          <div className="summary-item">
            <span>Check-in</span>
            <span>{bookingDetails.checkIn}</span>
          </div>
          <div className="summary-item">
            <span>Check-out</span>
            <span>{bookingDetails.checkOut}</span>
          </div>
          <div className="summary-item">
            <span>Guests</span>
            <span>{bookingDetails.guests}</span>
          </div>
          <div className="summary-total">
            <span>Total Cost</span>
            <span>₹{totalCost}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
