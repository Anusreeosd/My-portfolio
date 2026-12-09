import profilePic from '../assets/Anusree.jpeg'
import { ArrowDown, Code2, Mail } from 'lucide-react'

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-[#080812] text-white flex items-center justify-center px-6 py-20"
    >
      <div className="max-w-5xl mx-auto text-center">

        {}
        <div className="w-40 h-40 mx-auto mb-8 rounded-full overflow-hidden border-4 border-violet-400">
  <img
   src={profilePic}
    alt="Profile"
    className="w-full h-full object-cover"
  /> 
</div>

        {}
        <p className="text-violet-400 text-lg mb-4">
          Hello, I'm
        </p>

        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Anusree Chando Tuly
        </h1>

        <h2 className="text-xl md:text-2xl text-gray-300 mb-6">
          CSE Student & Aspiring Developer
        </h2>

        <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10">
          I am passionate about programming, web development,
          and learning new technologies. I enjoy building creative
          projects and improving my development skills.
        </p>

        {}
        <div className="flex flex-wrap justify-center gap-4">

          <a
            href="#projects"
            className="bg-violet-600 hover:bg-violet-700 px-7 py-3 rounded-lg font-semibold transition"
          >
            View My Work
          </a>

          <a
            href="#contact"
            className="border border-violet-400 text-violet-400 hover:bg-violet-400 hover:text-white px-7 py-3 rounded-lg font-semibold transition"
          >
            Contact Me
          </a>

        </div>

        {}
        <div className="flex justify-center items-center gap-8 mt-10">

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="text-gray-400 hover:text-red-400 transition"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="text-gray-400 hover:text-red-400 transition"
          >
            LinkedIn
          </a>

          <a
            href="#contact"
            className="text-gray-400 hover:text-violet-400 transition"
          >
            <Mail size={23} />
          </a>

        </div>

        {}
        <a
          href="#about"
          className="inline-block mt-16 text-violet-400 hover:text-white transition"
          aria-label="Scroll to About section"
        >
          <ArrowDown size={28} />
        </a>

      </div>
    </section>
  )
}

export default Hero