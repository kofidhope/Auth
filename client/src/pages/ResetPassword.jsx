import React, { useContext, useRef, useState } from 'react'
import { assets } from '../assets/assets'
import { Link, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext';
import axios from 'axios';
import { toast } from 'react-toastify';

function ResetPassword() {

  const inputRef = useRef([]);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [isEmailSent, setIsEmailSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [isOtpSubmitted, setIsOtpSubmitted] = useState(false);
  const navigate = useNavigate(); 

  axios.defaults.withCredentials = true;

  const {userData,getUserData,isLoggedIn,backendUrl} = useContext(AppContext);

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

  const handleSendEmail = async (e) =>{
    e.preventDefault();
    setLoading(true);
    try{
      const response = await axios.post(backendUrl + "/send-reset-otp?email="+email);
      if(response.status === 200){
        toast.success("OTP sent to your email");
        setIsEmailSent(true);
      }else{
        toast.error("Error sending OTP");
      }
  }catch(error){
      toast.error(error.message);
    }finally{
      setLoading(false);
    }
  }

  const handleVerify = async () =>{
    const otp = inputRef.current.map(input => input.value).join('');
    if(otp.length != 6){
      toast.error("Please enter a valid 6-digit OTP");
      return;
    }
    setOtp(otp);
    setIsOtpSubmitted(true);    
  }

  const handleNewPassword = async (e) =>{
    e.preventDefault();
    setLoading(true);
    try{
      const response = await axios.post(backendUrl + "/reset-password",{email, otp, newPassword},{ withCredentials: true });
      if(response.status === 200){
        toast.success("Password reset successful");
        navigate("/login");
      }else{
        toast.error("Error resetting password");
      }
    }catch(error){
      toast.error(error.message);
    }finally{
      setLoading(false);
    }
  }


  return (
      <div className='d-flex align-items-center justify-content-center vh-100 position-relative' style={{background:"linear-gradient(90deg, #6a5af9, #8268f9)",border:"none"}}>
          <Link to="/" className='position-absolute top-0 start-0 m-3 d-flex align-items-center text-decoration-none'>
            <img src={assets.logo3} alt="logo" height={52} width={52} />
            <span className="fw-bold fs-4 text-light">Authify</span>
          </Link>

        {/* reset password card */}

        {!isEmailSent && (
            <div className="rounded-4 p-5 text-center bg-white" style={{width:"100%",maxWidth:"400px"}}>
              <h4 className='mb-2'>Reset Password</h4>
              <p className="mb-4">Enter your Registered email Address</p>
              {/* form */}

              <form onSubmit={handleSendEmail}>
                <div className="input-group mb-3 bg-secondary bg-opacity-10 rounded-pill">
                  <span className="input-group-text bg-transparent border-0 ps-4">
                      <i className="bi bi-envelope"></i>
                  </span>
                  <input type="email" className="form-control bg-transparent border-0  ps-2 pe-4 rounded-end"
                    placeholder="Email Address"
                    style={{height:"50px"}}
                    onChange={(e) => setEmail(e.target.value)}
                    value={email}
                    required
                  />
                </div>
                <button className="btn btn-primary w-100 py-2" type='submit' onClick={handleSendEmail} disabled={loading}>
                  {loading ? 'Submitting...' : 'Submit'}
                </button>
              </form>
            </div>
        )}
        {/* otp card */}
          {!isOtpSubmitted && isEmailSent && (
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
              <button className="btn btn-primary w-100 py-2 mb-3" style={{borderRadius: "8px", background:"linear-gradient(90deg, #6a5af9, #8268f9)",border:"none"}} disabled={loading} onClick={handleVerify}>
                {loading ? 'Verifying...' : 'Verify Email'}
              </button>
            </div>
          )}

           {/* New Password Form*/}

                {isOtpSubmitted && isEmailSent && (
                  <div className="rounded-4 p-4 text-center bg-white" style={{width:"100%",maxWidth:"400px"}}>
                      <h4>New Password</h4>
                      <p className="mb-4">Enter the New Password Below</p>

                      <form onSubmit={handleNewPassword}>
                        <div className="input-group mb-4 bg-secondary bg-opacity-10 rounded-pill">
                          <span className="input-group-text bg-transparent border-0 ps-4">
                            <i className="bi bi-person-fill-lock"></i>
                          </span>
                          <input 
                          type="password" 
                          className="form-control bg-transparent border-0  ps-2 pe-4 rounded-end"
                          placeholder='New Password'
                          style={{height:"50px"}}
                          onChange={(e) => setNewPassword(e.target.value)}
                          value={newPassword}
                          required
                          />
                        </div>
                        <button className="btn btn-primary w-100 py-2" type='submit' disabled={loading} onClick={handleNewPassword}>
                          {loading ? 'loading...' : 'Submit'}
                        </button>          
                      </form>
                  </div>
                )}
      </div>
  )
}

export default ResetPassword
