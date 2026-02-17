import React from 'react'
import Image6 from './assets/Image6.jpg';
import Image7 from './assets/Image7.jpg';
import Image10 from './assets/Image10.jpg';
import pic1 from './assets/pic1.jpg';
import pic2 from './assets/pic2.jpg';
import pic3 from './assets/pic3.jpg';
import pic4 from './assets/pic4.jpg';
import pic5 from './assets/pic5.jpg';
import pic6 from './assets/pic6.jpg';
import pic7 from './assets/pic7.jpg';
import pic8 from './assets/pic8.jpg';
import { FaRupeeSign } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

const Dinner = () => {
  return (
    <div>
      <div className='Container'>
              <img src={Image6} alt="Image6" style={{width: '300px' , height: '200px' , marginTop: '40px'}}/>
              <h1 style={{fontSize: '50px' , marginTop: '-200px' , justifyContent: 'flex-start' , marginLeft: '320px'}}>Tandoori Roti</h1>
              <p style={{marginLeft: '310px'}}>Tandoori Roti is a traditional Indian flatbread made from whole wheat flour and cooked in a clay tandoor, giving it a slightly charred, smoky flavor.</p>
              <button style={{marginTop: '100px' , marginLeft: '110px' , background: 'red' , color: 'white' , border: 'none' , padding: '10px 10px'}}>ADD</button>
              <FaRupeeSign style={{marginLeft: "200px" , marginTop: "-170px" , fontSize: "25px"}} />
              <h1 style={{marginLeft: "380px" , marginTop: "-45px" , fontSize: "35px"}}>15</h1>
            </div>
            <div className='Container'>
              <img src={Image7} alt="Image7" style={{width: '300px' , height: '200px' , marginTop: '40px'}}/>
              <h3 style={{fontSize: '50px' , marginTop: '-200px' , justifyContent: 'flex-start' , marginLeft: '320px'}}>Rotis</h3>
              <p style={{marginLeft: '310px'}}>Rotis are soft, unleavened Indian flatbreads made from whole wheat flour, commonly cooked on a hot griddle and served with curries or vegetables.</p>
              <button style={{marginTop: '100px' , marginLeft: '110px' , background: 'red' , color: 'white' , border: 'none' , padding: '10px 10px'}}>ADD</button>
              <FaRupeeSign style={{marginLeft: "200px" , marginTop: "-170px" , fontSize: "25px"}} />
              <h1 style={{marginLeft: "380px" , marginTop: "-45px" , fontSize: "35px"}}>15</h1>
            </div>
            <div className='Container'>
              <img src={Image10} alt="Image10" style={{width: '300px' , height: '200px' , marginTop: '40px'}}/>
              <h3 style={{fontSize: '50px' , marginTop: '-200px' , justifyContent: 'flex-start' , marginLeft: '320px'}}>Butter Naam</h3>
              <p style={{marginLeft: '310px'}}>Butter Naan is a soft, leavened Indian flatbread cooked in a tandoor and brushed with melted butter for a rich, flavorful finish.</p>
              <button style={{marginTop: '100px' , marginLeft: '110px' , background: 'red' , color: 'white' , border: 'none' , padding: '10px 10px'}}>ADD</button>
              <FaRupeeSign style={{marginLeft: "200px" , marginTop: "-170px" , fontSize: "25px"}} />
              <h1 style={{marginLeft: "380px" , marginTop: "-45px" , fontSize: "35px"}}>15</h1>
            </div>
            <div className='Container'>
              <img src={pic1} alt="pic1" style={{width: '300px' , height: '200px' , marginTop: '40px'}}/>
              <h3 style={{fontSize: '50px' , marginTop: '-200px' , justifyContent: 'flex-start' , marginLeft: '320px'}}>Chicken Curry</h3>
              <p style={{marginLeft: '310px'}}>Chicken Curry is a flavorful dish made with tender chicken simmered in a spiced onion-tomato gravy, enriched with aromatic herbs and spices.</p>
              <button style={{marginTop: '100px' , marginLeft: '110px' , background: 'red' , color: 'white' , border: 'none' , padding: '10px 10px'}}>ADD</button>
              <FaRupeeSign style={{marginLeft: "200px" , marginTop: "-170px" , fontSize: "25px"}} />
              <h1 style={{marginLeft: "380px" , marginTop: "-45px" , fontSize: "35px"}}>110</h1>
            </div>
            <div className='Container'>
              <img src={pic2} alt="pic2" style={{width: '300px' , height: '200px' , marginTop: '40px'}}/>
              <h3 style={{fontSize: '50px' , marginTop: '-200px' , justifyContent: 'flex-start' , marginLeft: '320px'}}>Fish Curry</h3>
              <p style={{marginLeft: '310px'}}>Fish Curry is a tangy and spiced dish made with tender fish pieces simmered in a flavorful gravy of tamarind, coconut, or tomatoes, depending on the regional style.</p>
              <button style={{marginTop: '90px' , marginLeft: '110px' , background: 'red' , color: 'white' , border: 'none' , padding: '10px 10px'}}>ADD</button>
              <FaRupeeSign style={{marginLeft: "200px" , marginTop: "-170px" , fontSize: "25px"}} />
              <h1 style={{marginLeft: "380px" , marginTop: "-45px" , fontSize: "35px"}}>150</h1>
            </div>
            <div className='Container'>
              <img src={pic3} alt="pic3" style={{width: '300px' , height: '200px' , marginTop: '40px'}}/>
              <h3 style={{fontSize: '50px' , marginTop: '-200px' , justifyContent: 'flex-start' , marginLeft: '320px'}}>Mutton Curry</h3>
              <p style={{marginLeft: '310px'}}>Mutton Curry is a rich and hearty dish made with slow-cooked goat or lamb pieces in a spiced onion-tomato gravy, infused with bold Indian flavors.</p>
              <button style={{marginTop: '90px' , marginLeft: '110px' , background: 'red' , color: 'white' , border: 'none' , padding: '10px 10px'}}>ADD</button>
              <FaRupeeSign style={{marginLeft: "200px" , marginTop: "-170px" , fontSize: "25px"}} />
              <h1 style={{marginLeft: "380px" , marginTop: "-45px" , fontSize: "35px"}}>130</h1>
            </div>
            <div className='Container'>
              <img src={pic4} alt="pic4" style={{width: '300px' , height: '200px' , marginTop: '40px'}}/>
              <h3 style={{fontSize: '50px' , marginTop: '-200px' , justifyContent: 'flex-start' , marginLeft: '320px'}}>Panneer Curry</h3>
              <p style={{marginLeft: '310px'}}>Paneer Curry is a creamy and mildly spiced vegetarian dish made with soft paneer cubes simmered in a rich tomato or onion-based gravy.</p>
              <button style={{marginTop: '90px' , marginLeft: '110px' , background: 'red' , color: 'white' , border: 'none' , padding: '10px 10px'}}>ADD</button>
              <FaRupeeSign style={{marginLeft: "200px" , marginTop: "-170px" , fontSize: "25px"}} />
              <h1 style={{marginLeft: "380px" , marginTop: "-45px" , fontSize: "35px"}}>130</h1>
            </div>
            <div className='Container'>
              <img src={pic5} alt="pic5" style={{width: '300px' , height: '200px' , marginTop: '40px'}}/>
              <h3 style={{fontSize: '50px' , marginTop: '-200px' , justifyContent: 'flex-start' , marginLeft: '320px'}}>StrawBerry</h3>
              <p style={{marginLeft: '310px'}}>Strawberry Ice Cream is a sweet and creamy frozen dessert flavored with ripe strawberries, offering a refreshing burst of fruity flavor in every bite.</p>
              <button style={{marginTop: '90px' , marginLeft: '110px' , background: 'red' , color: 'white' , border: 'none' , padding: '10px 10px'}}>ADD</button>
              <FaRupeeSign style={{marginLeft: "200px" , marginTop: "-170px" , fontSize: "25px"}} />
              <h1 style={{marginLeft: "380px" , marginTop: "-45px" , fontSize: "35px"}}>160</h1>
            </div>
            <div className='Container'>
              <img src={pic6} alt="pic6" style={{width: '300px' , height: '200px' , marginTop: '40px'}}/>
              <h3 style={{fontSize: '50px' , marginTop: '-200px' , justifyContent: 'flex-start' , marginLeft: '320px'}}>Chocloate</h3>
              <p style={{marginLeft: '310px'}}>Caramel Chocolate is a decadent treat that combines smooth, rich chocolate with a gooey, sweet caramel center for a melt-in-your-mouth indulgence.</p>
              <button style={{marginTop: '90px' , marginLeft: '110px' , background: 'red' , color: 'white' , border: 'none' , padding: '10px 10px'}}>ADD</button>
              <FaRupeeSign style={{marginLeft: "200px" , marginTop: "-170px" , fontSize: "25px"}} />
              <h1 style={{marginLeft: "380px" , marginTop: "-45px" , fontSize: "35px"}}>200</h1>
            </div>
            <div className='Container'>
              <img src={pic7} alt="pic7" style={{width: '300px' , height: '200px' , marginTop: '40px'}}/>
              <h3 style={{fontSize: '50px' , marginTop: '-200px' , justifyContent: 'flex-start' , marginLeft: '320px'}}>Mango</h3>
              <p style={{marginLeft: '310px'}}>Caramella Mango is a luscious dessert or candy that blends the tropical sweetness of ripe mango with a rich, buttery caramel for a unique and indulgent flavor.</p>
              <button style={{marginTop: '90px' , marginLeft: '110px' , background: 'red' , color: 'white' , border: 'none' , padding: '10px 10px'}}>ADD</button>
              <FaRupeeSign style={{marginLeft: "200px" , marginTop: "-170px" , fontSize: "25px"}} />
              <h1 style={{marginLeft: "380px" , marginTop: "-45px" , fontSize: "35px"}}>150</h1>
            </div>
            <div className='Container'>
              <img src={pic8} alt="pic8" style={{width: '300px' , height: '200px' , marginTop: '40px'}}/>
              <h3 style={{fontSize: '50px' , marginTop: '-200px' , justifyContent: 'flex-start' , marginLeft: '320px'}}>Dry Fruits</h3>
              <p style={{marginLeft: '310px'}}>Dry Fruits are nutrient-packed snacks made from dried nuts and fruits like almonds, cashews, raisins, and apricots, often enjoyed for their natural sweetness and health benefits.</p>
              <button style={{marginTop: '90px' , marginLeft: '110px' , background: 'red' , color: 'white' , border: 'none' , padding: '10px 10px'}}>ADD</button>
              <FaRupeeSign style={{marginLeft: "200px" , marginTop: "-170px" , fontSize: "25px"}} />
              <h1 style={{marginLeft: "380px" , marginTop: "-45px" , fontSize: "35px"}}>150</h1>
            </div>
      
    </div>
  )
}

export default Dinner
