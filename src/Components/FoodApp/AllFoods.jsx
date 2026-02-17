import React from 'react';
import { useNavigate } from 'react-router-dom';
import logo from './assets/logo.jpg'
import PlainDosa from './assets/PlainDosa.webp';
import MasalaDosa from './assets/MasalaDosa.jpg';
import Photo2 from './assets/Photo2.jpg';
import Photo3 from './assets/Photo3.jpg';
import Photo4 from './assets/Photo4.jpg';
import Image1 from './assets/Image1.jpg';
import Image2 from './assets/Image2.jpg';
import Image3 from './assets/Image3.jpg';
import Image4 from './assets/Image4.jpg';
import Image5 from './assets/Image5.jpg';
import Image6 from './assets/Image6.jpg';
import Image7 from './assets/Image7.jpg';
import Image8 from './assets/Image8.jpg';
import Image9 from './assets/Image9.jpg';
import Image10 from './assets/Image10.jpg';
import pic1 from './assets/pic1.jpg';
import pic2 from './assets/pic2.jpg';
import pic3 from './assets/pic3.jpg';
import pic4 from './assets/pic4.jpg';
import pic5 from './assets/pic5.jpg';
import pic6 from './assets/pic6.jpg';
import pic7 from './assets/pic7.jpg';
import pic8 from './assets/pic8.jpg';
import { FaCartPlus } from "react-icons/fa";


const AllFoods = () => {
  const navigate = useNavigate();
  return (
    <div>
      <div className='Container' style={{background: 'brown'}}>
        <img src={logo} alt="logo" style={{width: '90px' , backgroundColor: 'brown' , padding: '20px 30px'}}/>
        <FaCartPlus onClick={() => navigate('/cart')} style={{fontSize: '60px' , marginLeft: '900px' , cursor: 'pointer'}}/>
      </div>
  <button className='category-btn' onClick={() => navigate('/BreakFast')} style={{background: 'red' , border: 'none' , outline: 'none' , position: 'absolute' , top: '40px' , left: '550px' , padding: '10px 20px' , color: 'white'}}>BreakFast</button>
  <button className='category-btn' onClick={() => navigate('/Lunch')} style={{background: 'red' , border: 'none' , outline: 'none' , position: 'absolute' , top: '40px' , left: '670px' , padding: '10px 20px' , color: 'white'}}>Lunch</button>
  <button className='category-btn' onClick={() => navigate('/Dinner')} style={{background: 'red' , border: 'none' , outline: 'none' , position: 'absolute' , top: '40px' , left: '770px' , padding: '10px 20px' , color: 'white'}}>Dinner</button>
  <div className='Container'>
    <img src={PlainDosa} alt="PlainDosa" style={{width: '350px' , height: '250px', marginTop: '80px' }}/>
    <img src={MasalaDosa} alt="MasalaDosa" style={{width: '350px' , height: '250px', marginTop: '-500px' , marginLeft: '70px'}}/>
    <img src={Photo2} alt="Photo2" style={{width: '350px' , height: '250px', marginTop: '-500px' , marginLeft: '70px'}}/>
    <img src={Photo3} alt="Photo3" style={{width: '350px' , height: '250px', marginTop: '70px' }}/>
    <img src={Photo4} alt="Photo4" style={{width: '350px' , height: '250px', marginTop: '70px' , marginLeft: '60px'}}/>
    <img src={Image1} alt="Image1" style={{width: '350px' , height: '250px', marginTop: '70px' , marginLeft: '60px'}}/>
    <img src={Image2} alt="Image2" style={{width: '350px' , height: '250px' , marginTop: '70px'}}/>
    <img src={Image3} alt="Image3" style={{width: '350px' , height: '250px', marginTop: '70px' , marginLeft: '60px'}}/>
    <img src={Image4} alt="Image4" style={{width: '350px' , height: '250px', marginTop: '70px' , marginLeft: '60px'}}/>
    <img src={Image5} alt="Image5" style={{width: '350px' , height: '250px' , marginTop: '70px'}}/>
    <img src={Image6} alt="Image6" style={{width: '350px' , height: '250px', marginTop: '70px' , marginLeft: '60px'}}/>
    <img src={Image7} alt="Image7" style={{width: '350px' , height: '250px', marginTop: '70px' , marginLeft: '60px'}}/>
    <img src={Image8} alt="Image8" style={{width: '350px' , height: '250px' , marginTop: '70px'}}/>
    <img src={Image9} alt="Image9" style={{width: '350px' , height: '250px', marginTop: '70px' , marginLeft: '60px'}}/>
    <img src={Image10} alt="Image10" style={{width: '350px' , height: '250px', marginTop: '70px' , marginLeft: '60px'}}/>
    <img src={pic1} alt="pic1" style={{width: '350px' , height: '250px' , marginTop: '70px'}}/>
    <img src={pic2} alt="pic2" style={{width: '350px' , height: '250px', marginTop: '70px' , marginLeft: '60px'}}/>
    <img src={pic3} alt="pic3" style={{width: '350px' , height: '250px', marginTop: '70px' , marginLeft: '60px'}}/>
    <img src={pic4} alt="pic4" style={{width: '350px' , height: '250px' , marginTop: '70px'}}/>
    <img src={pic5} alt="pic5" style={{width: '350px' , height: '250px', marginTop: '70px' , marginLeft: '60px'}}/>
    <img src={pic6} alt="pic6" style={{width: '350px' , height: '250px', marginTop: '70px' , marginLeft: '60px'}}/>
    <img src={pic7} alt="pic7" style={{width: '350px' , height: '250px' , marginTop: '70px'}}/>
    <img src={pic8} alt="pic8" style={{width: '350px' , height: '250px', marginTop: '70px' , marginLeft: '60px'}}/>
  </div>
    </div>
  );
};

export default AllFoods;
