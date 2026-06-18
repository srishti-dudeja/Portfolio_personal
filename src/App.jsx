import React from 'react'
import Navbar from './component/Navbar'
import Hero from './section/Hero'
import About from './section/About'
import Project from './section/Projects'
import Experience from './section/Experience'
import Testimonials from './section/Testimonials'
import Contact from './section/Contact'
import Footer from './component/Footer'

const App = () => {
  return (
  <div className='min-h-screen overflow-x-hidden'>
    <Navbar/>
    <main>
      <Hero/>
      <About/>
      <Project/>
      <Experience/>
      <Testimonials/>
      <Contact/>
      



    </main>
    <Footer/>


  </div>
  )
}

export default App