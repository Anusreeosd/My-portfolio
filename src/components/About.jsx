import { GraduationCap, Code2, UserRound } from 'lucide-react'

function About() {
  return (
    <section id="about" className="bg-[#0d0d18] py-24 px-6">
      <div className="max-w-7xl mx-auto">

        {}
        <div className="text-center mb-16">
          <p className="text-violet-400 font-semibold mb-3">
            GET TO KNOW ME
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            About <span className="text-violet-400">Me</span>
          </h2>

          <div className="w-20 h-1 bg-violet-500 mx-auto mt-5 rounded-full"></div>
        </div>

        {}
        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div className="bg-[#151525] border border-violet-500/20 rounded-2xl p-8">
            <UserRound size={45} className="text-violet-400 mb-6" />

            <h3 className="text-2xl font-bold text-white mb-5">
              Who Am I?
            </h3>

            <p className="text-gray-400 leading-8">
              I am a Computer Science and Engineering student
              with a strong interest in technology and software
              development. I enjoy learning programming,
              exploring new technologies, and creating useful
              web applications.
            </p>
          </div>

          <div className="space-y-6">

            <div className="flex gap-5 bg-[#151525] border border-white/10 rounded-2xl p-6">
              <GraduationCap size={35} className="text-violet-400 shrink-0" />

              <div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  Education
                </h3>
                <p className="text-gray-400">
                  Bachelor of Science in Computer Science and Engineering
                </p>
              </div>
            </div>

            <div className="flex gap-5 bg-[#151525] border border-white/10 rounded-2xl p-6">
              <Code2 size={35} className="text-violet-400 shrink-0" />

              <div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  My Interests
                </h3>
                <p className="text-gray-400">
                  Web Development, Programming, Problem Solving,
                  and Learning New Technologies.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default About