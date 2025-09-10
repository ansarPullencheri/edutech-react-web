import React from 'react'
import './AboutUs.css'
import miya from '../../../assets/img/miya.jpg'

const AboutUs=()=> {
  return (
    <div className='container'>
        <div className='about-us-container'>
            <div className='team-members'>
                <h2>Our Team</h2>
                <div className='member-card'>
                    <img className='member-image' src={miya} alt='done'/>
                    <h3 className='member-name'>Miya</h3>
                    <p className='member-role'>Co-founder</p>
                </div>
            </div>
            <div className='about-us-description'>
                <h1 className='about-us-heading'>About Us</h1>
                <p>lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum, facilis    lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum, facilis    </p>
            </div>
        </div>

    </div>
  )
}

export default AboutUs