import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import axios from 'axios';
import { toast } from 'react-toastify';
import { AppContext } from '../context/AppContext';

function Login() {

  const [isCreateAccount, setIsCreateAccount] = useState(false); 
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [Loding, setLoding] = useState(false);
  const {backendUrl,setIsLoggedIn,getUserData} = useContext(AppContext)
  const navigate = useNavigate();

  // function to handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    axios.defaults.withCredentials = true;
    setLoding(true)
    try {
        if(isCreateAccount){
          // register api
          const response = await axios.post(`${backendUrl}/register`,{name, email, password},{ withCredentials: true }) 
          if(response.status===201){
            navigate('/')
            toast.success("Registration successful.")
          } else {
            toast.error("Email already exists. Please try with a different email.")
          }          
        }else{
          // login api
          const response = await axios.post(`${backendUrl}/login`,{email, password},{ withCredentials: true })
          if(response.status===200){
            setIsLoggedIn(true);
            getUserData()
            navigate('/')
            toast.success("Login successful")
          } else {
            toast.error("Invalid credentials. Please try again.")
        }
      }
    } catch (error) { 
        toast.error(error.response.data.message)        
    }finally{
        setLoding(false)
    }
  }

  return (
    <div className="position-relative min-vh-100 d-flex align-items-center justify-content-center" style={{background: "linear-gradient(90deg, #6a5af9, #8268f9)", border: "none"}}>

      <div style={{position:"absolute", top:"20px",left:"30px",display:"flex",alignItems:"center"}}>

        <Link to="/" style={{display:"flex",gap:5,alignItems:"center",fontWeight:"bold",fontSize:"24px",textDecoration:"none"}}>
          <img src={assets.logo3} alt="logo" height={52} width={52} />
          <span className="fw-bold fs-4 text-light">Authify</span> 
        </Link>
      </div>
        {/*  form for the login page start */}
        <div className="card p-4" style={{maxWidth:"400px", width:"100%"}}>
          <h2 className="mb-4 text-center">
            {isCreateAccount ? 'Create Account' : 'Login'}
          </h2>
          <form onSubmit={handleSubmit}>
            {
            isCreateAccount && 
            (
            <div className="mb-3">
              <label htmlFor="fullname" className="form-label">Full Name</label>
              <input type="text" className="form-control" id="fullname" placeholder="Enter your Full name" required onChange={(e)=> setName(e.target.value)} value={name} />
            </div>
            )  
          }
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email address</label>
              <input type="email" className="form-control" id="email" placeholder="Enter your email" required onChange={(e)=> setEmail(e.target.value)} value={email} />
            </div>
            <div className="mb-3">
              <label htmlFor="password" className="form-label">Password</label>
              <input type="password" className="form-control" id="password" placeholder="Enter your password" required  onChange={(e)=> setPassword(e.target.value)} value={password}/>
            </div>
            {/* forget password */}
            <div className="d-flex justify-content-between mb-3">
              {/* <div className="form-check">
                <input type="checkbox" className="form-check-input" id="rememberMe" />
                <label className="form-check-label" htmlFor="rememberMe">Remember me</label>
              </div> */}

              <Link to="/reset-password" className="text-decoration-none">Forgot Password?</Link>
            </div>
            {/* forget password ends */}
            {/* submit buttom start */}
            <button type="submit" className="btn btn-primary w-100" disabled={Loding} onClick={handleSubmit}>
              {Loding ? "loading..." : isCreateAccount ? 'Sign Up' : 'Login'}
            </button>
            {/* ends */}
          </form>
          {/* form ends */}

          <div className="mt-3 text-center">
            <p className="mb-0">
              {isCreateAccount ? (
                <>
                Already have an account?{' '}
                <span
                  className="text-decoration-underline"
                  style={{ cursor: 'pointer' }}
                  onClick={() => setIsCreateAccount(false)}
                >
                  Login here
                </span>
              </> 
              ) : (
                <>
                Don't have an account?{' '}
                <span
                  className="text-decoration-underline"
                  style={{ cursor: 'pointer' }}
                  onClick={() => setIsCreateAccount(true)}
                >
                  Sign Up
                </span> 
                </>
              )
              }
            </p>
          </div> 
    </div>
    </div>
  )
}

export default Login
