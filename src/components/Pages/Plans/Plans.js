import React from 'react'
import './Plans.css'

function Plans() {
    const pricingData=[{
        title:"Regular member",
        price:"$0",
        duration:"/month",
        color:"#fff",
        features:[
            "ultimate access to all courses",
            "custemer support",
            "personal mentor",
            "standard options",
            "5 classess per week"
        ]
    },
    {
        title:"Premium member",
        price:"$100",
        duration:"/month",
        color:"#6f55f2",
        features:[
            "ultimate access to all courses",
            "custemer support",
            "personal mentor",
            "standard options",
            "5 classess per week"
        ]},
        {
            title:"Standard member",
            price:"$10",
            duration:"/month",
            color:"#fff",
            features:[
                "ultimate access to all courses",
                "custemer support",
                "personal mentor",
                "standard options",
                "5 classess per week"
            ]}]
  return (
    <div className='container'>
        <div className='pricing_top'>
            <h2 className='section_title'>Premium pricing plan</h2>
            <p> unlock the full potential of our platform</p>
        </div>
        <div className='pricing_wrapper'>
            {pricingData.map((pricingItem,index)=>(
            <div className='pricing_item'key={index}>
                <div className='pricing_card_top' style={{background:pricingItem.color}}>
                    <h2 className='section_title'>{pricingItem.title}</h2>
                    <h2 className='pricing_section_title'>
                        {pricingItem.price}<span>{pricingItem.duration}</span>
                    </h2>
                </div>
                <div className='services'>
                    <ul>
                        {pricingItem.features.map((feature,index)=>(
                         <li key={index}>{feature}</li>   
                        ))}
                    </ul>
                    <button className='register-btn'>join</button>
                </div>
            </div>
            ))}
        </div>
            
    </div>
  )
}

export default Plans