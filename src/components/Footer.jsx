function Footer() {
  return (
    <footer className="bg-[#080812] border-t border-white/10 py-7 px-6">
      <div className="max-w-7xl mx-auto text-center">

        <h2 className="text-2xl font-bold text-violet-400 mb-3">
          Portfolio.
        </h2>

        <p className="text-gray-400 text-sm">
          Designed & Built with React and Tailwind CSS.
        </p>

        <p className="text-gray-500 text-sm mt-4">
          © {new Date().getFullYear()} Anusree Chando Tuly. All Rights Reserved.
        </p>

      </div>
    </footer>
  )
}

export default Footer