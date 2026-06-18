import {
  Code2,
  Palette,
  Database,
  Globe,
  Rocket
} from "lucide-react";
import React from 'react'
const highlight = [
  {
    icon: Code2,
    title: "Frontend Development",
    description:
      "Building responsive and interactive web applications using React and JavaScript.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Creating modern, user-friendly interfaces with smooth animations and clean layouts.",
  },
  {
    icon: Globe,
    title: "Web Performance",
    description:
      "Optimizing websites for speed, accessibility, and better user experience.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description:
      "Optimizing websites for speed, accessibility, and better user experience.",
  },
]
const About = () => {
  return (
    <section id="about" className="py-32 pt-20 relative overflow-hidden">
      <div className="conatiner mx-auto px-6 relative z-10 ">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/**Left column */}
          <div className="space-y-8 ">
            <div className="animate-fade-in">
              <span className="text-blue-300 text-3xl font-medium tracking-wider uppercase ">About Me </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight animate-fade-in delay-100 text-blue-200">Building the future,
              <span className="font-serif italic font-normal text-white">  One component at a time</span></h2>

            {/*paragraph section */}
            <div className="space-y-4 text-gray-400 animate-fade-in delay-200 ">
            <p>
              Hi, I'm Srishti, a passionate Frontend Developer who loves creating modern, responsive, and user-friendly web applications. I enjoy transforming ideas into interactive digital experiences using technologies like HTML, CSS, JavaScript, React.js, and Tailwind CSS.
            </p>
            <p>As a continuous learner, I am always exploring new technologies and improving my problem-solving skills. My goal is to build impactful products that provide seamless user experiences while growing as a developer every day.
            </p>
          </div>


          <div className="glass rounded-2xl p-6 glow-border animate-fad-in delay-300">
            <p className="text-lg font-medium italic ">My mission is to transform ideas into innovative digital solutions through thoughtful design and development. I aim to build applications that are accessible, scalable, and meaningful for users around the world.
</p>
          </div>
          </div>


          {/**Right column */}

          <div className="grid sm:grid-cols-2 gap-6">
            { highlight.map((skill,idx)=>(
              <div key={idx} className="glass p-6 rounded-3xl animate-fade-in " style={{
                animationDelay:`${(idx+1)*100}ms`
              }}>
                <div className="w-12 h-12 rounded=xl bg-green-900/20 flex items-center justify-center mb-4 hover:bg-green-400/30 rounded-2xl">
                  <skill.icon className="w-6 h-6 text-cyan-500"/>
                </div>
                <h3 className="text-lg font-semibold mb-2">{skill.title}</h3>
                <p className="sm:text-sm text-gray-400">{skill.description}</p>

              </div>
            ))}

          </div>
        </div>
      </div>

    </section>
  )
}

export default About