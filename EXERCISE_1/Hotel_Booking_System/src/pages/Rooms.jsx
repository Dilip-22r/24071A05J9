import {useContext} from 'react';
import {useNavigate} from 'react-router-dom';
import {AppContext} from '../App';
import './Rooms.css';

const rooms=[
  {
    id: 1,
    name: 'Standard Room',
    price: 120,
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=1000&auto=format&fit=crop',
    amenities: ['1 Queen Bed','Free Wi-Fi','TV']
 },
  {
    id: 2,
    name: 'Deluxe Ocean View',
    price: 250,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1000&auto=format&fit=crop',
    amenities: ['1 King Bed','Ocean View','Mini Bar','Balcony']
 },
  {
    id: 3,
    name: 'Presidential Suite',
    price: 500,
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=1000&auto=format&fit=crop',
    amenities: ['2 Bedrooms','Private Pool','Butler Service','Living Area']
 },
  {
    id: 4,
    name: 'Family Suite',
    price: 320,
    image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=1000&auto=format&fit=crop',
    amenities: ['2 Queen Beds','Connecting Rooms','Kid Friendly','Kitchenette']
 }
];

const Rooms=()=>{
  const {currentUser}=useContext(AppContext);
  const navigate=useNavigate();

  const handleBook=(room)=>{
    navigate('/booking',{state: {room}});
  };

  return (
    <div>
      <div className="dashboard-header">
        <div>
          <h1>Welcome,{currentUser?.name}</h1>
          <p>Find your perfect stay at Sitara.</p>
        </div>
      </div>

      <div className="room-grid">
        {rooms.map(room=>(
          <div className="room-card" key={room.id}>
            <img src={room.image} alt={room.name} className="room-image" />
            <div className="room-content">
              <h3>{room.name}</h3>
              <div className="room-price">₹{room.price} / night</div>
              <div className="room-amenities">
                {room.amenities.map((amenity,index)=>(
                  <span key={index} className="amenity-badge">{amenity}</span>
                ))}
              </div>
              <button 
                className="btn btn-primary btn-block"
                onClick={()=>handleBook(room)}
              >
                Book This Room
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Rooms;
