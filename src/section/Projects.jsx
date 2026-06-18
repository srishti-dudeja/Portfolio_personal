import React from "react";
import { ArrowUpRight, Computer } from "lucide-react";

const projects = [
  {
    title: "Tic Tac Toe",
    description:
      "Developed an interactive Tic Tac Toe game featuring turn management, winner detection, and restart functionality using HTML, CSS, and JavaScript.",
    image:
    "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&auto=format&fit=crop",
    tags: ["HTML", "CSS", "JavaScript"],
    link: "https://tic-tac-toe-one-steel-19.vercel.app/",
    Github: "https://github.com/srishti-dudeja/tic-tac-toe",
  },

  {
    title: "Calculator",
    description:
      "Built a responsive calculator application capable of performing arithmetic operations with an intuitive user interface using React and JavaScript.",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800",
    tags: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
    link: "https://calculator-steel-rho-81.vercel.app/",
    Github: "https://github.com/srishti-dudeja/Calculator",
  },

  {
    title: "Password Generator",
    description:
      "Created a secure password generator with customizable password length and character options for enhanced security.",
    image:
      "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800",
    tags: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
    link: "https://password-generator-iota-gilt-75.vercel.app/",
    Github: "https://github.com/srishti-dudeja/Password-Generator",
  },

  {
    title: "Notes Website",
    description:
      "Designed a notes management application that allows users to create, edit, and delete notes efficiently.",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800",
    tags: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
    link: "https://notes-manager-seven.vercel.app/",
    Github: "https://github.com/srishti-dudeja/Notes-manager",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-32 pt-1 pb-10 relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Heading */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-blue-300 text-2xl font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in delay-100 text-blue-400">
            Projects that{" "}
            <span className="font-serif italic font-normal text-white">
              make an impact.
            </span>
          </h2>

          <p className="text-gray-400 animate-fade-in delay-200">
            A selection of my recent work, from web applications to tools that
            solve real-world problems.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-60"></div>

                {/* Action Buttons */}
                <div className="absolute inset-0 flex items-center justify-center gap-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-white/20 backdrop-blur-md hover:bg-cyan-500 hover:text-black transition-all duration-300"
                  >
                    <ArrowUpRight className="w-6 h-6" />
                  </a>

                  <a
                    href={project.Github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-white/20 backdrop-blur-md hover:bg-cyan-500 hover:text-black transition-all duration-300"
                  >
                    <Computer className="w-6 h-6" />
                  </a>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-blue-300 transition-colors">
                    {project.title}
                  </h3>


                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ArrowUpRight
                      className="w-6 h-6 text-cyan-300 cursor-pointer group-hover:text-blue-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                    />
                  </a>
                </div>

                <p className="text-gray-400">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-4 py-1.5 rounded-full bg-gray-700 text-sm font-medium border border-white text-gray-300 hover:border-blue-300 hover:text-blue-300 transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;