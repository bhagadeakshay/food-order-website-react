import React, { useState } from 'react'
import { assets } from '../../assets/assets'
import "./LoginPopup.css"

const LoginPopup = ({setShowLogin}) => {
  const [currState,setCurrState] = useState("Login");

  return (
    <div className='login-popup'>
      <form action="" className="login-popup-container">
        <div className="login-popup-title">
          <h2>{currState}</h2>
          <img onClick={() => setShowLogin(false)} src={assets.cross_icon} alt=""  />
        </div>

        <div className="login-popup-inputs">

          {currState === "Login" ? <> </>:
            <input type="text" placeholder='Enter your name' required/>
          }
          <input type="email" placeholder='Enter your email' required />
          <input type="password" placeholder='Enter your password' required />
        </div>
        
        {currState === "Sign Up" ? 
        (
          <div className="login-popup-condition">
          <input type="checkbox" required />
          <p>i agree to the terms of use & privacy policy</p>
        </div>
        ):<></>
      }

        <button>{currState === "Sign Up" ? "Create Account" : "Login"}</button>

        

        {currState === "Login" ? 
        (
        <p>Create a new account ?
        <span onClick={() => setCurrState("Sign Up")}>Click Here</span></p>
        )
        : (
         <p>Already Have an Account?
        <span onClick={() => setCurrState("Login")}>Login Here</span>
        </p>
        )
        }
      
      </form>


      
    </div>
  )
}

export default LoginPopup
