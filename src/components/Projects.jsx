import { Code2, ExternalLink } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'Portfolio Website',
    description:
      'A personal portfolio website built to showcase my skills, projects, and background as a CSE student.',
    technologies: ['React', 'Tailwind CSS', 'Vite'],
    github: 'https://github.com/',
    demo: '#',
  },
  {
    id: 2,
    title: 'BMI Calculator',
    description:
      'A simple BMI Calculator that calculates Body Mass Index based on height and weight.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/',
    demo: '#',
  },
  {
    id: 3,
    title: 'Task Manager',
    description:
      'A task management application that helps users organize and keep track of their daily tasks.',
    technologies: ['React', 'JavaScript', 'CSS'],
    github: 'https://github.com/',
    demo: '#',
  },
]

function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#080812] text-white px-6 py-24"
    >
      <div className="max-w-6xl mx-auto">

        {}
        <div className="text-center mb-16">
          <p className="text-violet-400 font-semibold mb-3">
            MY WORK
          </p>

          <h2 className="text-3xl md:text-4xl font-bold">
            My Projects
          </h2>

          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Here are some of the projects I have worked on.
          </p>
        </div>

        {}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-[#11111f] border border-violet-400/20 rounded-2xl p-7 hover:border-violet-400 transition duration-300 hover:-translate-y-2"
            >
              {}
              <div className="w-14 h-14 rounded-xl bg-violet-500/20 flex items-center justify-center mb-6">
                <Code2 size={28} className="text-violet-400" />
              </div>

              {}
              <h3 className="text-xl font-bold mb-3">
                {project.title}
              </h3>

              <p className="text-gray-400 leading-relaxed mb-6">
                {project.description}
              </p>

              {}
              <div className="flex flex-wrap gap-2 mb-7">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs text-violet-300 bg-violet-500/10 px-3 py-2 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {}
              <div className="flex items-center gap-5">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-gray-300 hover:text-violet-400 transition"
                >
                  <Code2 size={18} />
                  GitHub
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-gray-300 hover:text-violet-400 transition"
                >
                  <ExternalLink size={18} />
                  Live Demo
                </a>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Projects