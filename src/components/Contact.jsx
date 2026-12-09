import { Mail, MapPin, MessageCircle } from 'lucide-react'

function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#0d0d16] text-white px-6 py-24"
    >
      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-14">
          <p className="text-violet-400 font-semibold mb-3">
            GET IN TOUCH
          </p>

          <h2 className="text-4xl font-bold mb-4">
            Contact Me
          </h2>

          <p className="text-gray-400 max-w-xl mx-auto">
            Have a question or want to work together?
            Feel free to contact me.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-[#151523] border border-violet-400/20 rounded-xl p-7 text-center">
            <Mail size={32} className="text-violet-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Email</h3>
            <a
              href="mailto:your-email@example.com"
              className="text-gray-400 hover:text-violet-400 break-all"
            >
              anusree672tuly@gmail.com
            </a>
          </div>

          <div className="bg-[#151523] border border-violet-400/20 rounded-xl p-7 text-center">
            <MapPin size={32} className="text-violet-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Location</h3>
            <p className="text-gray-400">Sylhet, Bangladesh</p>
          </div>

          <div className="bg-[#151523] border border-violet-400/20 rounded-xl p-7 text-center">
            <MessageCircle size={32} className="text-violet-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Connect</h3>
            <p className="text-gray-400">
              Let's connect and share ideas!
            </p>
          </div>

        </div>

        <div className="text-center mt-12">
          <a
            href="mailto:your-email@example.com"
            className="inline-block bg-violet-600 hover:bg-violet-700 px-8 py-3 rounded-lg font-semibold transition"
          >
            Send Me an Email
          </a>
        </div>

      </div>
    </section>
  )
}

export default Contact