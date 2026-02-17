import React, {useState} from 'react'
import './AgeCalculator.css'

const AgeCalculator = () => {
  const [birthday, setBirthdate] = useState('');
  const [age, setAge] = useState(0);
  const calculateAge = () => {
    const today = new Date();
    const birthdateDate = new Date(birthday);
    let age = today.getFullYear() - birthdateDate.getFullYear();
    const monthDiff = today.getMonth() - birthdateDate.getMonth();
    if(monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthdateDate.getDate())) {
        age--;
    }
    setAge(age);
  }
  const resetCalculator = () => {
    setBirthdate('');
    setAge(0);
  }
  return (
    <div>
      <div className='calculator'>
        <h2 className='calculator_title'>Age Calculator</h2>
        <p className='para calculator_title'>The Age Calculator can determine the age or interval between two dates. The calculated age will be displayed in years.</p>
      <div className='calculator_middle'>
        <div className='right'>
            <h4>Date of Birth</h4>
            <input className='date' type='date' value={birthday} onChange={e => setBirthdate(e.target.value)}/>
            <div className='button_div'>
                <button className='button' onClick={calculateAge} >Calculate Age</button>
                <button className="button" onClick={resetCalculator}> Reset </button> </div>
            </div>
      </div>
      <div className='left'>
        <div className='Calculator_middle_para'>
            <h1>Your Age Is</h1>
        </div>
            <h1 className='Age_heading'>{birthday ? age : ''}</h1>
      </div>
      </div>

    </div>
  )
}

export default AgeCalculator
