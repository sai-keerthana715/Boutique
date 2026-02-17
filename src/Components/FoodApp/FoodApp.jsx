import React, {useState} from 'react';
import { useNavigate, Link } from 'react-router-dom'; 
import './FoodApp.css';
import logo from './assets/logo.jpg';
import { FaUser } from "react-icons/fa";
import { FaLock } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa";



const FoodApp = () => {
  const [action, setAction] = useState('');
  const navigate = useNavigate();
  const registerLink = () => {
    setAction('active');
  }
  const loginLink = () => {
    setAction('');
  }
  const handleRegister = (event) => {
    event.preventDefault();
    alert('Registered successfully!');
  };
  const handleLogin = (event) => {
    event.preventDefault();
    alert('Login successfully!');
    navigate('/allfoods');
  };
  
  return (
    <div className='Logo'>
  <img src={logo} alt="Logo" style={{ width: '50px', height: 'auto' }} />
  <div className={`Wrapper ${action === 'active' ? 'active' : ''}`}>
    <div className='form-box login'>
      <form onSubmit={handleLogin}>
        <h1>Login</h1>
        <div className='input-box'>
          <input type="text" placeholder='username' required />
          <FaUser className='icon' />
        </div>
        <div className='input-box'>
          <input type="password" placeholder='password' required />
          <FaLock className='icon'/>
        </div>
        <div className='remember-forgot'>
          <label><input type="checkbox" />Remember me</label>
          <a href="#">Forgot password</a>
        </div>
        <button type="submit">Login</button>
        <div className='register-link'>
          <p>Don't have an account? <a href="#" onClick={registerLink}>Register</a></p>
        </div>
      </form>
    </div>

    <div className='form-box register'>
      <form onSubmit={handleRegister}>
        <h1>Register</h1>
        <div className='input-box'>
          <input type="text" placeholder='username' required />
          <FaUser className='icon' />
        </div>
        <div className='input-box'>
          <input type="email" placeholder='Email' required />
          <FaEnvelope className='icon'/>
        </div>
        <div className='input-box'>
          <input type="password" placeholder='password' required />
          <FaLock className='icon'/>
        </div>
        <div className='remember-forgot'>
          <label><input type="checkbox" />I Agree to the terms & conditions</label>
          <a href="#">Forgot password</a>
        </div>
        <button type="submit">Register</button>
        <div className='register-link'>
          <p>Already have an account? <a href="#" onClick={loginLink}>Login</a></p>
        </div>
      </form>
    </div>
  </div>
</div>

  );
};

export default FoodApp;
