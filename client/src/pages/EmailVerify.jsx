import React, { useContext, useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext';
import axios from 'axios';
import { toast } from 'react-toastify';

function EmailVerify() {

  const inputRef = useRef([]);
  const [loading, setLoading] = useState(false);
  const {userData,getUserData,isLoggedIn,backendUrl} = useContext(AppContext);
  const navigate = useNavigate();

  const handleChange = (e,index) =>{
    e.preventDefault();
    const value = e.target.value.replace(/\D/, '');
    e.target.value = value;
    if(value && index < 5){
      inputRef.current[index + 1].focus();
    }
  }

  const handlekeyDown = (e,index) =>{    
    if(e.key === 'Backspace' && !e.target.value && index > 0){
      inputRef.current[index - 1].focus();
    }
  }

  const handlePaste = (e) =>{
    e.preventDefault();
    const pasteData = e.clipboardData.getData('text').slice(0,6).split('');
    pasteData.forEach((digit,index) => {
      if(inputRef.current[index]){
        inputRef.current[index].value = digit;
      }
    });
    const next = pasteData.length < 6 ? pasteData.length : 5;
    inputRef.current[next].focus();
  }
  
  const handleVerify = async () =>{
    const otp = inputRef.current.map(input => input.value).join('');
    if(otp.length != 6){
      toast.error("Please enter a valid 6-digit OTP");
      return;
    }
    setLoading(true);
    // Api call to verify otp
    try {      
       const response = await axios.post(backendUrl+"/verify-otp",{otp},{ withCredentials: true });
        if(response.status === 200){
          toast.success("OTP verified successfully");  
          console.log("Updated userData after OTP:", userData);
          await getUserData();
          navigate("/");        
        }else{
          toast.error("Invalid OTP. Please try again.");
        }
      } catch (error) {
        toast.error("Failed to verify OTP please try again"); 
      } finally{
        setLoading(false);
      }
  }

  // preventing users to visit this page after verified
  useEffect(()=>{
    isLoggedIn && userData && userData.isAccountVerified && navigate("/")
  },[isLoggedIn,userData])

  return (
    <div className="email-verify-container d-flex align-items-center justify-content-center vh-100 position-relative" style={{background:"linear-gradient(90deg, #6a5af9, #8268f9)",border:"none"}}>
      <Link to="/" className='position-absolute top-0 start-0 p-4 d-flex align-items-center gap-2 text-decoration-none'>
        <img src={assets.logo3} alt="logo" height={52} width={52} />
         <span className="fw-semibold fs-4 text-light">Authify</span>
      </Link>

      <div className="p-5 rounded-4 shadow bg-white" style={{width: "400px"}}>
        <h4 className='text-center fw-bold mb-2'>Email Verify OTP</h4>
        <p className="text-center mb-4">
          Enter the OTP sent to your email address to verify your account.
        </p>
        {/* OTP Input Fields */}
        <div className="d-flex justify-content-between gap-2 text-center text-white mb-4">
          {[...Array(6)].map((_, index) => (
            <input 
              key={index}
              type="text"
              maxLength="1"
              className="form-control text-center fs-4 otp-input"
              ref={(el) => (inputRef.current[index] = el)}
              onChange={(e) => handleChange(e, index)}
              onKeyDown={(e) => handlekeyDown(e, index)}
              onPaste={handlePaste}
              style={{width: "50px", height: "50px", borderRadius: "8px"}}
            />
          ))}
        </div>
        {/* Verify Button */}
        <button className="btn btn-primary w-100 py-2 mb-3" style={{borderRadius: "8px", background:"linear-gradient(90deg, #6a5af9, #8268f9)",border:"none"}} onClick={handleVerify} disabled={loading}>
          {loading ? 'Verifying...' : 'Verify Email'}
        </button>
      </div>

    </div>
  )
}

export default EmailVerify
