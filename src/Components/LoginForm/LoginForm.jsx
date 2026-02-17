import React, {useState} from 'react';
import './LoginForm.css';


const LoginForm = () => {
    const [action,setAction] = useState("Login");
  return (
    <div className='container'>
        <div className="header">
            <div className="text">{action}</div>
            <div className="underline"></div>
        </div>
        <div className="inputs">
            {action==="Login"?<div></div>:<div className="input">
                <input type="text" placeholder='username' />
            </div>}
            <div className="input">
                <input type="email" placeholder='email'/>
            </div>
            <div className="input">
                <input type="password" placeholder='password'/>
            </div>
            {action==="Sign Up"?<div></div>:<div className="forgot-password">Forgot password? <span>Click Here</span></div>}
            <div className="submit-container">
                <div className={action==="Login"?"submit gray":"submit"} onClick={()=>{setAction("Sign Up")}}>Sign Up</div>
                <div className={action==="Sign Up"?"submit gray":"submit"} onClick={()=>{setAction("Login")}}>Login</div>
            </div>
        </div>
    </div>
  )
}

export default LoginForm



