import {useContext,useEffect,useState} from 'react';
import {useLocation,Link} from 'react-router-dom';
import {AppContext} from '../App';
import './MyBookings.css';

const MyBookings=()=>{
  const {myBookings}=useContext(AppContext);
  const location=useLocation();
  const [successMessage,setSuccessMessage]=useState('');

  useEffect(()=>{
    if (location.state?.success) {
      setSuccessMessage('Payment successful! Your booking has been confirmed.');
      const timer=setTimeout(()=>setSuccessMessage(""),5000);
      return()=>clearTimeout(timer);
   }
 },[location]);

  return (
    <div>
      <div className="dashboard-header">
        <div>
          <h1>My Bookings</h1>
          <p>View all your past and upcoming reservations.</p>
        </div>
      </div>

      {successMessage && <div className="success-message">{successMessage}</div>}

      {myBookings.length === 0 ? (
        <div className="card empty-state-card">
          <h2 className="empty-state-title">No Bookings Found</h2>
          <p className="empty-state-desc">You haven't made any reservations yet.</p>
          <Link to="/rooms" className="btn btn-primary">Browse Rooms</Link>
        </div>
      ) : (
        <div className="booking-list">
          {myBookings.map(booking=>(
            <div className="booking-item" key={booking.id}>
              <div className="booking-item-details">
                <div className="booking-item-title">{booking.room.name}</div>
                <div className="booking-item-dates">
                  {booking.checkIn} to {booking.checkOut} ({booking.days} nights)
                </div>
                <div className="booking-item-meta">
                  Guests: {booking.guests} | Total Paid: <strong className="booking-item-price">₹{booking.totalCost}</strong>
                </div>
              </div>
              <div className="booking-item-status">
                {booking.status}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
