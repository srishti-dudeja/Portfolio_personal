import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import React, { useState } from 'react'

const certifications = [
  {
    title: "Frontend Development Certification",
    institution: "Ducat Institute",
    duration: "2025 - 2026",
    description:
      "Completed comprehensive training in modern frontend development, gaining hands-on experience in building responsive and interactive web applications using industry-standard practices.",
  },
  {
    title: "C/C++ Programming Certification",
    institution: "Sonlok Institute",
    duration: "2022",
    description:
      "Developed a strong foundation in programming concepts including data types, loops, functions, arrays, pointers, and object-oriented programming using C and C++.",
  },
  {
    title: "Java Spoken Tutorial Certification",
    institution: "IIT Bombay",
    duration: "8 November 2023",
    description:
      "Successfully completed the Java Spoken Tutorial program, learning core Java concepts such as classes, objects, inheritance, exception handling, and application development fundamentals.",
  },
];

const Testimonials = () => {

  const [activeidx, setActiveidx] = useState(0);
  const next=()=>{
    setActiveidx((prev)=>(
      (prev+1)%certifications.length
    ))
  };

  const previous=()=>{
     setActiveidx((prev)=>(
      (prev-1+certifications.length)%certifications.length
    ))

  }
  return (
   <section id="testimonials" className='py-32 pt-1 relative overflow-hidden '>
    <div className='absolute top-1/2 left-1/2 w-3xl bg-blue-300 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 '/>
      < div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">

        <div className='text-center mx-auto max-w-3xl mb-16'>
          <span className='text-blue-300 text-2xl font-medium tracking-wider uppercase animate-fade-in'>
            Certifications
          </span>
          <h2 className='text-3xl md:text-4xl font-bold mt-4  mb-6 animate-fade-in delay-100 text-blue-400'>
              A collection of certifications and courses that reflect  
 <span className='font-serif italic fonr-normal text-white'> my dedication.</span>
          </h2>

          <p className='text-gray-400 animate-fade-in delay-200'>
          Certifications and training programs that have strengthened my programming knowledge and frontend development skills.
          </p>
        </div>


        {/*certifications */}
        <div className='max-w-4xl mx-auto'>
          <div className='relative'>
            {/**name */}

            <div className='glass p-8 rounded-3xl md:p-12 glow-border animate-fade-in delay-200'>
              <div className='absolute -top-7 left-8 w-12 h-12 rounded-full bg-cyan-800 flex items-center justify-center'> 
                {<Quote className='w-6 h-6 '/>}
              </div>



                <div className='text-base md:text-2xl font-medium leading-relaxed mb-2 '>
                  {certifications[activeidx].title}
                </div>
              <blockquote className='flex items-center gap-4 text-2xl md:text-xl tracking-wider mb-3'>
                 "{certifications[activeidx].institution}"
              </blockquote>
              <div>
                <div className='leading-relaxed tracking-wider text-gray-300 text-sm '>
                {certifications[activeidx].description}
                </div>
                <div className='mt-2 text-sm text-gray-400'>{certifications[activeidx].duration}</div>
                <div>

                </div>
              </div>
            </div>
          </div>


          {/*certification */}
          <div className='flex items-center justify-center gap-4 mt-6'>
            <button className='p-3 rounded-full glass hover:bg-teal-400/40 transition-all '>
              <ChevronLeft onClick={previous}/>
            </button>

            <div className='flex gap-4'>
              {certifications.map((_,idx)=>(
                <button key={idx} onClick={()=>setActiveidx(idx)} className={`w-2 h-2 rounded-full transition-all duration-300 ${idx===activeidx?"w-8 bg-cyan-400":"bg-gray-400/30 hover:bg-gray-400/80"}`}/>
              ))}
            </div>

            <button  className='p-3 rounded-full glass hover:bg-teal-400/40 transition-all'><ChevronRight onClick={next}/></button>
          </div>

        </div>
</div>


   </section>
  )
}

export default Testimonials