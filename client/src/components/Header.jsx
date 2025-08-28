import React, { use, useContext } from 'react'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext'

function Header() {

  const {userData}= useContext(AppContext)

  return (
    <div className="text-center py-5 d-flex flex-column align-items-center justify-content-center px-3" style={{minHeight:"80vh"}}>
      <img src={assets.logo2} alt="header" width={120} className='mb-4' />
      <h5 className="fw-semi-bold">
        Hey {userData ? userData.name : 'Developer'} <span role='img' aria-label='wave'>👋</span> 
      </h5>
      <h1 className="f-bold display-5 mb-3">Welcome to our product</h1>
      <p className="text-muted fs-5 mb-4" style={{maxWidth: '500px'}}>
        Let's start with a quick tour and you can set up with thw authentication in no time.
      </p>

      <button className="btn btn-outline-dark rounded-pill px-4 py-2  ">
          Get Started
      </button>

    </div>
  )
}

export default Header
