import React from 'react'
import Navbar from './component/Navbar'
import Hero from './component/Hero'
import About from './component/About'
import Services from './component/Services'
import Tours from './component/Tours'
import Footer from './component/Footer'

import {toursData, servicesData} from './data'
const App = () => {
  return (
    <>
    <Navbar/>
    <Hero/>
    <About/>
    <Services data={servicesData}/>
    <Tours data={toursData}/>
    <Footer/>
    </>
  )
}

export default App