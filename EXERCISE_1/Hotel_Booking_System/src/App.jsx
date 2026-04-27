import {useState,createContext,useContext} from 'react';
import {BrowserRouter,Routes,Route,Navigate} from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Rooms from './pages/Rooms';
import Booking from './pages/Booking';
import Payment from './pages/Payment';
import MyBookings from './pages/MyBookings';
import Contact from './pages/Contact';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import './App.css';

export const AppContext=createContext();

const ProtectedRoute=({children})=>{
  const {currentUser}=useContext(AppContext);
  if (!currentUser) {
    return <Navigate to="/login" replace />;
 }
  return (
    <>
      <div className="page-wrapper">
        <div className="container">
          {children}
        </div>
      </div>
    </>
  );
};

const App=()=> {
  const [registeredUsers,setRegisteredUsers]=useState([]);
  const [currentUser,setCurrentUser]=useState(null);
  const [myBookings,setMyBookings]=useState([]);

  const value={
    registeredUsers,
    setRegisteredUsers,
    currentUser,
    setCurrentUser,
    myBookings,
    setMyBookings
 };

  return (
    <AppContext.Provider value={value}>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Navigate to="/register" replace />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />

          <Route path="/rooms" element={<ProtectedRoute><Rooms /></ProtectedRoute>} />
          <Route path="/booking" element={<ProtectedRoute><Booking /></ProtectedRoute>} />
          <Route path="/payment" element={<ProtectedRoute><Payment /></ProtectedRoute>} />
          <Route path="/my-bookings" element={<ProtectedRoute><MyBookings /></ProtectedRoute>} />
          <Route path="/contact" element={<ProtectedRoute><Contact /></ProtectedRoute>} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </AppContext.Provider>
  );
}

export default App;
