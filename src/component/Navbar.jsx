import React, { useEffect, useState } from 'react'
import Button from '../layout/Button'
import { Menu, X } from 'lucide-react';
const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Education" },
  { href: "#testimonials", label: "Certification" }

];

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isscroll, setIsscroll] = useState(false)
  useEffect(
    () => {
      const handlescroll = () => {
        setIsscroll(window.scrollY > 50);
      };
      window.addEventListener("scroll", handlescroll);
      return () => window.removeEventListener("scroll", handlescroll);
    }, []
  );

  return (
    <header className={`fixed top-0 transition-all duration-500 right-0 left-0 ${isscroll ? "glass-strong py-6" : "bg-transparent py-6"}  z-50 `}>
      <nav className='container mx-auto px-6 flex justify-between'>
        <a href="#" className='text-2xl font-bold tracking-tight hover:text-blue-300'>Srishti</a>
        {/*Desktop nav */}
        <div className='items-center hidden md:flex gap-1 '>
          <div className='glass rounded-full px-2 py-1 flex items-center gap-1 '>
            {navLinks.map((link, index) => (
              <a href={link.href} key={index} className='px-4 py-2 text-sm text-gray-400 hover:text-white rounded-full hover:bg-blue-700'>{link.label}</a>
            ))}
          </div>
        </div>

        {/*CTA button*/}
        <div className='hidden md:block'>
          <Button size="sm">Contact me</Button>
        </div>
        {/*Mobile Menu Button */}
        <button className='md:hidden p-2 text-gray-100 cursor-pointer' onClick={() => {
          setIsMobileMenuOpen((prev) => !prev)
        }}>
          {isMobileMenuOpen ? <X /> : <Menu size={24} color="white" />}

        </button>
      </nav>
      {/*mobile menu */}
      {isMobileMenuOpen && (<div className='md:hidden glass-strong animate-fade-in'>
        <div className='container mx-auto px-6 py-6 flex flex-col gap-4 '>
          {navLinks.map((link, index) => (
            <a href={link.href} key={index} 
            onClick={()=>{
              setIsMobileMenuOpen(false)
            }}
            className='text-lg text-gray-300 hover:text-white '>{link.label}</a>
          ))}
          <a href="#contact">
          <Button onClick={()=>setIsMobileMenuOpen(false)} className="w-full">Contact me</Button></a>
        </div>

      </div>)}

    </header>
  )
}

export default Navbar