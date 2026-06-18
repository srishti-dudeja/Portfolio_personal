import React from 'react'
import Button from '../layout/Button'
import { ArrowRight, GitBranch } from 'lucide-react'
import { AnimatedBorder } from '../layout/AnimatedBorder'
import { Download, Computer, ChevronDown } from 'lucide-react'
import {
  NavLink,
  Link
} from "react-router-dom";



const skills = [
  "HTML",
  "CSS",
  "Javascript",
  "React Js",
  "Tailwind Css",
  "Bootstrap",
  "Figma",
  "Canva",
  "Advanced Excel",
  "Canva",
  "MySql",
  "Python",
  "Git"
];
const Hero = () => {
  return (
    <section className='relative min-h-screen flex items-center overflow-hidden'>

      <div className='absolute inset-0'>
        <img src="/p2.jpg" alt="" className='w-full h-full object-cover opacity-40' />
      </div>
      <div className='absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background' />


      <div className='absolute inset-0 overflow-hidden pointer-events-none'>
        {[...Array(50)].map((_, i) => (
          <div key={i} className='absolute w-1.5 h-1.5 rounded-full opactiy-60'
            style={{
              backgroundColor: "#97e0e7",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `dots ${13 + Math.random() * 20}s ease-in-out infinite `,
              animationDelay: `${Math.random * 4}s`

            }}
          >

          </div>
        ))}
      </div>

      <div className='container mx-auto px-6 pt-32 pb-20 relative z-10'>
        <div className='grid lg:grid-cols-2 gap-12 items-center'>
          {/*left section */}
          <div className='space-y-8'>
            <div className='animate-fade-in '>
              <span className='inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-white'>
                <span className='w-2 h-2 dela bg-blue-600 rounded-full animate-plus' />Frontend Developer
              </span>
            </div>

            <div className='space-y-4'>
              <h1 className='text-4xl md:text-3xl lg:text-4xl bold delay-100 leading-tight animate-fade-in'>
                A seasoned  <br /><span className='text-green-300 glow-text '>Frontend Developer</span>
                <br />
                transforming ideas into   <br /> stunning  Digital <br />
                <span className='font-serif italic font-normal text-white'> Experiences </span>
              </h1>

              <p className='text-lg text-gray-350 max-w-lg animate-fade-in delay-300 text-gray-300'>
                Hi, I'm Srishti Dudeja - a Frontend Developer focused on building clean, responsive, and high-performance web applications.
              </p>
            </div>
            {/*CTA */}
            <div className='flex flex-wrap gap-3 animate-fade-in delay-300'>

              <a href="#contact">
                <Button size="lg">
                  Contact me
                  <ArrowRight className='w-5 h-5' />
                </Button>
              </a>
              <a href="/Srishti_Cv.pdf" target='_blank'>
              <AnimatedBorder >
                <Download className="w-5 h-5" />
                View Cv
              </AnimatedBorder>
              </a>
            </div>





          </div>
          {/*right section */}
          <div className='relative animate-fade-in delay-300'>
            {/*profile image */}
            <div className='relative max-w-md mx-auto '>
              <div className='relative glass rounded-full p-2 glow-border '>
                <img src="https://framerusercontent.com/images/UN71ADW4uPKDkdoddfVNRmj2Dgk.png?width=1336&height=976" alt="" className=" border-5 border-cyan-200 bg-blue-500 rounded-full object-cover " />
              </div>
            </div>
          </div>
        </div>



        {/*skills sections */}
        <div className="mt-20 animate-fade-in delay-600">
          <p className='text-xl text-gray-200 mb-10 text-center'>
            Technologies I work with
          </p>
          <div className="relative overflow-hidden">
            <div className='flex animate-marquee'>
              {[...skills, ...skills].map((skills, idx) => (
                <div key={idx} className=" flex-shrink-0 px-8 py-4">
                  <span className='text-xl font-semibold text-gray-400 transition-colors hover:text-white '>{skills}</span></div>
              ))}
            </div>
          </div>
        </div>
      </div>


      <div
        className="absolute bottom-8  left-1/2 -translate-x-1/2 
      animate-fade-in animation-delay-800"
      >
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
        >
          <span className="text-xs uppercase tracking-wider mt-30">Scroll</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </a>
      </div>
    </section>
  )
}

export default Hero