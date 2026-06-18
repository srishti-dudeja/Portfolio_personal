import React from 'react'

const Footer = () => {
  return (
    <footer className="p-4 bg-background border-t border-white/10">
      <div className="mx-auto max-w-screen-xl">
        <div className="md:flex md:justify-between">
          
          {/* Logo */}
          <div className="mb-6 md:mb-0">
            <a href="#home" className="flex items-center">
              <span className="text-heading self-center text-2xl font-semibold whitespace-nowrap">
                Srishti Dudeja
              </span>
            </a>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-2 md:gap-30">

            {/* About */}
            <div>
            <a href="#about">  <h2 className="mb-6 text-sm font-semibold text-heading uppercase">
                About
              </h2>
</a>
              <ul className="text-body font-medium">
                <li className="mb-4">
                  <a
                    href="#projects"
                    className="hover:underline"
                  >
                    Projects
                  </a>
                </li>

                

                <li>
                  <a
                    href="#contact"
                    className="hover:underline"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Social Links */}
            <div>
              <h2 className="mb-6 text-sm font-semibold text-heading uppercase">
                Follow Me
              </h2>

              <ul className="text-body font-medium">
                <li className="mb-4">
                  <a
                    href="https://github.com/srishti-dudeja"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    GitHub
                  </a>
                </li>

                <li>
                  <a
                    href="https://www.linkedin.com/in/srishti-dudeja-2b0747235"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>

          </div>
        </div>


     
      </div>
    </footer>
  )
}

export default Footer