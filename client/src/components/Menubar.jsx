import { useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext';
import {useContext, useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

function Menubar() {

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const {userData, backendUrl, setUserData,setIsLoggedIn} = useContext(AppContext)
  const navigate = useNavigate()

  useEffect( () => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = async () => {
    // handle logout logic here
    try{
      axios.defaults.withCredentials = true;
      const response = await axios.post(backendUrl +"/logout")
      if(response.status===200){
        setIsLoggedIn(false);
        setUserData(false)
        navigate("/")
      }       
    }catch(error){
      toast.error(error.response.data.message);
    }
  } 

  // send verification email if not verified
  const sendVerificationOtp = async () => {
    try{
      axios.defaults.withCredentials = true;
      const response = await axios.post(backendUrl + "/send-otp")
      if(response.status===200){
        navigate("/email-verify")
        toast.success("Otp has been sent successfully");
      }else{
        toast.error("Failed to send otp. Please try again");
      }
    }catch{
      toast.error(error.response.data.message);
    }
  }

  return (
    <nav className='navbar bg-white px-5 py-4 d-flex justify-content-between align-items-center'>
      <div className="d-flex align-items-center gap-2">
        <img src={assets.logo_home} alt="logo" width={80} height={80} />
        <span className='fw-bold fs-4 text-dark'>Authify</span>
      </div>

      { userData ? (
        <div className="position-relative" ref={dropdownRef}> 
            <div className="bg-dark text-white rounded-circle d-flex justify-content-center align-items-center" style={{
              width: "40px",
              height: "40px",
              cursor: "pointer",
              userSelect: "none"
            }} onClick={() => setDropdownOpen((prev)=>!prev)}>
              {userData.name[0].toUpperCase()}            
            </div>

            {dropdownOpen && (
              <div className="position-absolute bg-white shadow rounded p-2" style={{top: "50px", right: 0, width: "200px", zIndex: 100}}>
                {!userData.accountVerified && (
                  <div className="dropdown-item py-1 px-2" onClick={sendVerificationOtp} style={{cursor:"pointer"}}>
                      Verify Email
                  </div>
                )}
                <div className="dropdown-item py-1 px-2 text-danger" style={{cursor:"pointer"}} onClick={handleLogout}>
                    Logout
                </div>

              </div>
              )}                          
        </div>
      ) : (
        <div className="btn btn-outline-dark rounded-pill px-3" onClick={() => navigate("/login")}>
        Login <i className="bi bi-arrow-right ms-2"></i>
      </div>
      )}
    </nav>
  )
}

export default Menubar
