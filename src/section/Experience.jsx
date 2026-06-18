import React from 'react'

const education = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    institution: "Dronacharya College of Engineering",
    percentage: "68%",
    duration: "2021 - 2025",
    description:
      "Compeleted a degree in Computer Science with a strong interest in web development, problem-solving, and software engineering.",
  },
  {
    degree: "Senior Secondary Education (Class XII)",
    institution: "Sh S.n. Shri Sidheshwar public school",
    percentage: "85%",
    duration: "2020 - 2021",
    description:
      "Completed higher secondary education with dedication to academic excellence and analytical learning.",
  },
  {
    degree: "Secondary Education (Class X)",
    institution: "Sh S.n. Shri Sidheshwar public school",
    percentage: "80%",
    duration: "2018 - 2019",
    description:
      "Built a strong academic foundation while developing problem-solving and critical-thinking skills.",
  },
];
const Experience = () => {
  return (
    <section id="experience" className='py-32 pt-10 relative overflow-hidden'>
      <div className='absolute top-1/2 left-1/4 w-96 h-96 rounded-full blur-3xl -translte-y-1/2'/>

      <div className='container mx-auto px-6 relative z-10'>
        {/**section  header */}
        <div className='max-w-3xl mb-16'>
          <span className=' text-blue-300 text-4xl sm:text-2xl font-medium tracking-wider uppercase animate-fade-in'> Education </span>
          <p className=' text-gray-400 animate-fade-in delay-200 mt-5'>
            A timeline of my growth , from a beginner to an Engineer leading teams and building products at scale
          </p>
        </div>
    {/**timeline */}
    <div className="relative">
  {/* Vertical Timeline Line */}
  <div
    className="
      absolute
      left-4
      md:left-1/2
      top-0
      bottom-0
      w-1
      bg-gradient-to-b
      from-cyan-400
      via-cyan-300
      to-transparent
      md:-translate-x-1/2
      timeline-glow
    "
  />

  <div className="space-y-12">
    {education.map((exp, idx) => (
      <div key={idx} className="relative pl-12 md:pl-0 grid md:grid-cols-2 gap-8 animate-fade-in
      "
      style={{ animationDelay:`${(idx+1)*150}ms`}}>
        {/* Timeline Dot */}
        <div
         className='absolute left-0 md:left-1/2 top-0 w-5 h-5 bg-cyan-300 rounded-full translate-x-1/3 md:-translate-x-1/2 ring-2 ring-blue-500 z-10'
        />

        {/* Card */}
        <div  className={`pl-8 md:pl-0 ${idx%2===0 ? "md:pr-16 md:text-right":"md:col-start-2 md:pl-16"}`}
         
        >
          <div className={` glass p-6 rounded-2xl border border-green-400/30 hover:border-green-600/80 transition-all duration-500`}>
          
          <span className="text-cyan-300 text-sm">
            {exp.duration}
          </span>

          <h3 className="text-xl font-bold mt-2 text-white">
            {exp.degree}
          </h3>

          <p className="text-gray-300 mt-1">
            {exp.institution}
          </p>

          <p className="text-gray-400 mt-3">
            {exp.description}
          </p>

          <p className="text-cyan-400 mt-3 font-semibold">
            {exp.percentage}
          </p>
        </div>
        </div>
        
      </div>
    ))}
  </div>
</div>

      </div>

   



    </section>
  )
}

export default Experience