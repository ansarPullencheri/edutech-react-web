import React from 'react'
import tc from '../../../assets/img/tc.png'
import './Community.css'

function Community() {

/*************  ✨ Windsurf Command ⭐  *************/
/**
 * Opens the WhatsApp web interface in a new tab
 */
/*******  02fa1bcf-f3c6-4b6c-aaa6-e2fc3ee58886  *******/
    const handleClick =()=>{
          window.open('https://www.whatsapp.com/','_blank')  
    }
  return (
    <div className='container'>
        <div className='start-wrapper'>
            <div className='start-img'>
                <img src={tc}/>
            </div>
            <div className='start-content'>
                <h2>join our free tech community</h2>
                <p>lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                <button className='register-btn' onClick={handleClick}>join now</button>
            </div>
        </div>
    </div>
  )
}

export default Community