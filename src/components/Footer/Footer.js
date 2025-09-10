import React from 'react'
import './Footer.css'
import footer from '../../assets/img/footer.png'
import { Link } from 'react-router-dom'
import AbutUs from '../Pages/AboutUs/AboutUs'
import ContactUs from '../Pages/ContactUs/ContactUs'

function Footer() {
    const handleClick =()=>{
        window.scrollTo(0,0)
    }
  return (
    <footer className='footer'>
        <div className='container'>
            <div className='footer_wrapper'>
                <div className='footer_box'>
                    <div className='logo'>
                        <div className='logo-img'>
                            <img src={footer}/>
                        </div>
                        <h2>Logo</h2>
                    </div>
                    <p>lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                </div>
                <div className='footer_box'>
                    <h4 className='footer_title'>Company</h4>
                    <ul className='footer_links'>
                        <li><Link to='/courses' onClick={handleClick}>Our programs</Link></li>
                        <li><Link to='/services'onClick={handleClick}>Our plan</Link></li>
                        <li><a>Become a member</a></li>
                        
                    </ul>
                </div>
                <div className='footer_box'>
                    <h4 className='footer_title'>Qiick links</h4>
                    <ul className='footer_links'>
                        <li><Link to='/AboutUs' onClick={handleClick}>About Us</Link></li>
                        <li><Link to='/ContactUs'onClick={handleClick}>Contact Us</Link></li>
                        <li><Link to='/Support'>Support us</Link></li>
                        
                    </ul>   
                </div>
            </div>
        </div>

    </footer>
  )
}

export default Footer