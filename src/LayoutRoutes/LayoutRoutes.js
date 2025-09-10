import React from 'react'
import { BrowserRouter as Router,Route,Routes } from 'react-router-dom'
import Header from "../components/Header/Header"
import Footer from "../components/Footer/Footer"

import Home from '../components/Pages/Home/Home'
import Plans from '../components/Pages/Plans/Plans'
import Courses from '../components/Pages/Courses/Courses'
import AboutUs from '../components/Pages/AboutUs/AboutUs'
import ContactUs from '../components/Pages/ContactUs/ContactUs'
import Support from '../components/Pages/Support/Support'

function LayoutRoutes() {
  return (
    <Router>
        <Header/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/edutech-react-web' element={<Home/>}/>
        <Route path='/services' element={<Plans/>}/>
        <Route path='/courses' element={<Courses/>}/>
        <Route path='/AboutUs' element={<AboutUs/>}/>
        <Route path='/ContactUs' element={<ContactUs/>}/>
        <Route path='/Support' element={<Support/>}/>
        
        
      </Routes>
      <Footer/>
    </Router>
  )
    
  
}

export default LayoutRoutes