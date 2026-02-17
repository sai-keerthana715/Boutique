import React from 'react'
import PlainDosa from './assets/PlainDosa.webp';
import MasalaDosa from './assets/MasalaDosa.jpg';
import Photo2 from './assets/Photo2.jpg';
import Photo3 from './assets/Photo3.jpg';
import Photo4 from './assets/Photo4.jpg'
import { FaRupeeSign } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';


const BreakFast = () => {
  const navigate = useNavigate();
  return (
    <div>
      <div className='Container'>
        <img
          src={PlainDosa} alt="PlainDosa"
          style={{ width: '300px', height: '200px', top: '90px' }}/>
        <div className="image-info"
          style={{padding: '20px' , marginLeft: '20px', display: 'flex', flexDirection: 'column', marginTop: '-150px',}}>
          <h3 style={{fontSize: '50px', marginTop: '-60px', justifyContent: 'flex-start', marginLeft: '305px',}}>
             Plain Dosa
          </h3>
          <p style={{ marginLeft: '270px' }}>
            A traditional South Indian dish made from fermented rice and lentil batter.
          </p>
          <h2 style={{marginLeft: '325px' , color: 'black' , marginTop:'20px' , fontSize: '35px'}}>30</h2>
          <FaRupeeSign style={{marginLeft: '300px' , marginTop: '-30px' , fontSize: '25px'}}/>
          <button onClick={() => navigate('/cart')}
            style={{marginTop: '50px', width: '60px', backgroundColor: 'red', border: 'none', color: 'white', padding: '10px 10px', marginLeft: '60px',}}
          >
            ADD
          </button>
        </div>
        <div className='Container'>
          <img src={MasalaDosa} alt="MasalaDosa" style={{width: '300px' , height: '200px'}} />
          <h3 style={{fontSize: '50px' , marginTop: '-200px' , justifyContent: 'flex-start' , marginLeft: '320px'}}>Masala Dosa</h3>
          <p style={{marginLeft: '310px'}}>Masala dosa is a popular South Indian dish consisting of a crispy, fermented rice and lentil crepe filled with a spiced potato filling, typically served with chutneys and sambar.</p>
          <button onClick={() => navigate('/cart')} style={{marginTop: '90px' , marginLeft: '110px' , background: 'red' , color: 'white' , border: 'none' , padding: '10px 10px'}}>ADD</button>
          <FaRupeeSign style={{marginLeft: "200px" , marginTop: "-170px" , fontSize: "25px"}} />
          <h1 style={{marginLeft: "380px" , marginTop: "-45px" , fontSize: "35px"}}>40</h1>
        </div>
        <div className='Container'>
          <img src={Photo2} alt="Photo2" style={{width: '300px' , height: '200px' , marginTop: '40px'}} />
          <h3 style={{fontSize: '50px' , marginTop: '-200px' , justifyContent: 'flex-start' , marginLeft: '320px'}}>Pongadalu</h3>
          <p style={{marginLeft: '310px'}}>Pongadalu are a traditional South Indian snack made from fermented rice and urad dal batter, typically cooked in a special pan to form crisp, round dumplings.</p>
          <button onClick={() => navigate('/cart')} style={{marginTop: '90px' , marginLeft: '110px' , background: 'red' , color: 'white' , border: 'none' , padding: '10px 10px'}}>ADD</button>
          <FaRupeeSign style={{marginLeft: "200px" , marginTop: "-170px" , fontSize: "25px"}} />
          <h1 style={{marginLeft: "380px" , marginTop: "-45px" , fontSize: "35px"}}>30</h1>
        </div>
        <div className='Container'>
          <img src={Photo3} alt="Photo3" style={{width: '300px' , height: '200px' , marginTop: '40px'}} />
          <h3 style={{fontSize: '50px' , marginTop: '-200px' , justifyContent: 'flex-start' , marginLeft: '320px'}}>Puri</h3>
          <p style={{marginLeft: '310px'}}>Puri is a deep-fried Indian bread made from unleavened wheat flour dough, puffed up into golden, crispy rounds.</p>
          <button onClick={() => navigate('/cart')} style={{marginTop: '100px' , marginLeft: '110px' , background: 'red' , color: 'white' , border: 'none' , padding: '10px 10px'}}>ADD</button>
          <FaRupeeSign style={{marginLeft: "200px" , marginTop: "-170px" , fontSize: "25px"}} />
          <h1 style={{marginLeft: "380px" , marginTop: "-45px" , fontSize: "35px"}}>40</h1>
        </div>
        <div className='Container'>
          <img src={Photo4} alt="Photo4" style={{width: '300px' , height: '200px' , marginTop: '40px'}}/>
          <h3 style={{fontSize: '50px' , marginTop: '-200px' , justifyContent: 'flex-start' , marginLeft: '320px'}}>Idli</h3>
          <p style={{marginLeft: '310px'}}>Idli is a soft, steamed South Indian cake made from fermented rice and urad dal batter, typically enjoyed with chutney and sambar.</p>
          <button onClick={() => navigate('/cart')} style={{marginTop: '100px' , marginLeft: '110px' , background: 'red' , color: 'white' , border: 'none' , padding: '10px 10px'}}>ADD</button>
          <FaRupeeSign style={{marginLeft: "200px" , marginTop: "-170px" , fontSize: "25px"}} />
          <h1 style={{marginLeft: "380px" , marginTop: "-45px" , fontSize: "35px"}}>40</h1>
        </div>
      </div>
    </div>
      
  )
}

export default BreakFast 