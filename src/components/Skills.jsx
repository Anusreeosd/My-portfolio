import {
  Code2,
  Palette,
  Database,
  Wrench,
  Globe,
} from 'lucide-react'

const skillGroups = [
  {
    title: 'Frontend Development',
    icon: Code2,
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
  },
  {
    title: 'Styling',
    icon: Palette,
    skills: ['Tailwind CSS', 'Bootstrap', 'Responsive Design'],
  },
  {
    title: 'Programming Languages',
    icon: Database,
    skills: ['Java', 'Python', 'C'],
  },
  {
    title: 'Tools & Technologies',
    icon: Wrench,
    skills: ['Git', 'GitHub', 'VS Code', 'Vite'],
  },
  {
    title: 'Web Technologies',
    icon: Globe,
    skills: ['REST API', 'JSON', 'DOM'],
  },
]

function Skills() {
  return (
    <section id="skills" className="bg-[#080812] py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-violet-400 font-semibold mb-3">
            WHAT I CAN DO
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            My <span className="text-violet-400">Skills</span>
          </h2>

          <div className="w-20 h-1 bg-violet-500 mx-auto mt-5 rounded-full"></div>

          <p className="text-gray-400 mt-6">
            Technologies and tools I use to build projects.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

          {skillGroups.map((group) => {
            const Icon = group.icon

            return (
              <div
                key={group.title}
                className="bg-[#151525] border border-white/10 rounded-2xl p-7 hover:border-violet-500/50 hover:-translate-y-2 transition duration-300"
              >
                <div className="w-14 h-14 bg-violet-500/10 rounded-xl flex items-center justify-center mb-6">
                  <Icon size={30} className="text-violet-400" />
                </div>

                <h3 className="text-xl font-bold text-white mb-6">
                  {group.title}
                </h3>

                <div className="flex flex-wrap gap-3">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-violet-500/10 text-violet-300 border border-violet-500/20 px-3 py-2 rounded-lg text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}

        </div>
      </div>
    </section>
  )
}

export default Skills