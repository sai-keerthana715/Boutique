import React from 'react'
import Image1 from './assets/Image1.jpg';
import Image2 from './assets/Image2.jpg';
import Image3 from './assets/Image3.jpg';
import Image4 from './assets/Image4.jpg';
import Image5 from './assets/Image5.jpg';
import Image8 from './assets/Image8.jpg';
import Image9 from './assets/Image9.jpg'
import { FaRupeeSign } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

const Lunch = () => {
  return (
    <div className='Container'>
      <img src={Image1} alt="Image1" style={{width: '300px' , height: '200px' , marginTop: '40px'}}/>
      <h3 style={{fontSize: '50px' , marginTop: '-200px' , justifyContent: 'flex-start' , marginLeft: '320px'}}>Mutton Biryani</h3>
      <p style={{marginLeft: '310px'}}>Mutton Biryani is a rich and aromatic rice dish made with tender marinated mutton, basmati rice, and a blend of traditional Indian spices, often cooked in layers.</p>
      <button style={{marginTop: '90px' , marginLeft: '110px' , background: 'red' , color: 'white' , border: 'none' , padding: '10px 10px'}}>ADD</button>
      <FaRupeeSign style={{marginLeft: "200px" , marginTop: "-170px" , fontSize: "25px"}} />
      <h1 style={{marginLeft: "380px" , marginTop: "-45px" , fontSize: "35px"}}>160</h1>
      <div className='Container'>
        <img src={Image2} alt="Image2" style={{width: '300px' , height: '200px' , marginTop: '40px'}}/>
        <h3 style={{fontSize: '50px' , marginTop: '-200px' , justifyContent: 'flex-start' , marginLeft: '320px'}}>Chicken Biryani</h3>
        <p style={{marginLeft: '310px'}}>Chicken Biryani is a flavorful and aromatic rice dish made by layering marinated chicken with spiced basmati rice and slow-cooking it to perfection.</p>
        <button style={{marginTop: '90px' , marginLeft: '110px' , background: 'red' , color: 'white' , border: 'none' , padding: '10px 10px'}}>ADD</button>
        <FaRupeeSign style={{marginLeft: "200px" , marginTop: "-170px" , fontSize: "25px"}} />
        <h1 style={{marginLeft: "380px" , marginTop: "-45px" , fontSize: "35px"}}>140</h1>
      </div>
      <div className='Container'>
        <img src={Image3} alt="Image3" style={{width: '300px' , height: '200px' , marginTop: '40px'}}/>
        <h3 style={{fontSize: '50px' , marginTop: '-200px' , justifyContent: 'flex-start' , marginLeft: '320px'}}>Veg Biryani</h3>
        <p style={{marginLeft: '310px'}}>Veg Biryani is a fragrant and colorful rice dish made with mixed vegetables, aromatic spices, and saffron-infused basmati rice, cooked together or in layers.</p>
        <button style={{marginTop: '100px' , marginLeft: '110px' , background: 'red' , color: 'white' , border: 'none' , padding: '10px 10px'}}>ADD</button>
        <FaRupeeSign style={{marginLeft: "200px" , marginTop: "-170px" , fontSize: "25px"}} />
        <h1 style={{marginLeft: "380px" , marginTop: "-45px" , fontSize: "35px"}}>120</h1>
      </div>
      <div className='Container'>
        <img src={Image4} alt="Image4" style={{width: '300px' , height: '200px' , marginTop: '40px'}}/>
        <h3 style={{fontSize: '50px' , marginTop: '-200px' , justifyContent: 'flex-start' , marginLeft: '320px'}}>Veg Fried Rice</h3>
        <p style={{marginLeft: '310px'}}>Veg Fried Rice is a quick and tasty Indo-Chinese dish made with stir-fried rice, colorful vegetables, and soy-based seasoning.</p>
        <button style={{marginTop: '100px' , marginLeft: '110px' , background: 'red' , color: 'white' , border: 'none' , padding: '10px 10px'}}>ADD</button>
        <FaRupeeSign style={{marginLeft: "200px" , marginTop: "-170px" , fontSize: "25px"}} />
        <h1 style={{marginLeft: "380px" , marginTop: "-45px" , fontSize: "35px"}}>70</h1>
      </div>
      <div className='Container'>
        <img src={Image5} alt="Image5" style={{width: '300px' , height: '200px' , marginTop: '40px'}}/>
        <h3 style={{fontSize: '50px' , marginTop: '-200px' , justifyContent: 'flex-start' , marginLeft: '320px'}}>Chicken Fried Rice</h3>
        <p style={{marginLeft: '310px'}}>Chicken Fried Rice is a savory stir-fried rice dish made with tender chicken pieces, vegetables, and flavorful sauces, often served as a popular Indo-Chinese meal</p>
        <button style={{marginTop: '90px' , marginLeft: '110px' , background: 'red' , color: 'white' , border: 'none' , padding: '10px 10px'}}>ADD</button>
        <FaRupeeSign style={{marginLeft: "200px" , marginTop: "-170px" , fontSize: "25px"}} />
        <h1 style={{marginLeft: "380px" , marginTop: "-45px" , fontSize: "35px"}}>80</h1>
      </div>
      <div className='Container'>
         <img src={Image8} alt="Image8" style={{width: '300px' , height: '200px' , marginTop: '40px'}}/>
         <h3 style={{fontSize: '50px' , marginTop: '-200px' , justifyContent: 'flex-start' , marginLeft: '320px'}}>Gulab Jamun</h3>
         <p style={{marginLeft: '310px'}}>Gulab Jamun is a classic Indian dessert made of deep-fried milk solids soaked in fragrant sugar syrup flavored with rose and cardamom.</p>
         <button style={{marginTop: '90px' , marginLeft: '110px' , background: 'red' , color: 'white' , border: 'none' , padding: '10px 10px'}}>ADD</button>
         <FaRupeeSign style={{marginLeft: "200px" , marginTop: "-170px" , fontSize: "25px"}} />
        <h1 style={{marginLeft: "380px" , marginTop: "-45px" , fontSize: "35px"}}>80</h1>
      </div>
      <div className='Container'>
        <img src={Image9} alt="Image9" style={{width: '300px' , height: '200px' , marginTop: '40px'}}/>
        <h3 style={{fontSize: '50px' , marginTop: '-200px' , justifyContent: 'flex-start' , marginLeft: '320px'}}>Apricot Delight</h3>
        <p style={{marginLeft: '310px'}}>Apricot Delight is a rich and creamy dessert made with stewed apricots, custard, and nuts, often layered for a sweet and tangy treat.</p>
        <button style={{marginTop: '90px' , marginLeft: '110px' , background: 'red' , color: 'white' , border: 'none' , padding: '10px 10px'}}>ADD</button>
        <FaRupeeSign style={{marginLeft: "200px" , marginTop: "-170px" , fontSize: "25px"}} />
        <h1 style={{marginLeft: "380px" , marginTop: "-45px" , fontSize: "35px"}}>120</h1>
      </div>
    </div>
  )
}

export default Lunch
