import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa'
function Footer() {
  return (
    <footer className="bg-slate-900 text-white text-center py-6 mt-10">

      <h2 className="text-xl font-bold">
        CampusFix AI
      </h2>

      <p className="text-slate-400 text-sm mt-2">
        AI Powered Campus Issue Reporting System
      </p>
      <div className="flex flex-wrap justify-center gap-5 mt-4 text-sm">
        <a href="/" className="hover:text-blue-400">Home</a>
        <a href="/dashboard" className="hover:text-blue-400">Dashboard</a>
        <a href="/login" className="hover:text-blue-400">Login</a>
      </div>

      <div className="flex justify-center gap-5 mt-4 text-xl">
       <FaGithub title="GitHub" />
       <FaLinkedin title="LinkedIn" />
       <FaInstagram title="Instagram" />
      </div>
      <p className="text-sm mt-4">
        © {new Date().getFullYear()} CampusFix AI. All rights reserved.
      </p>

    </footer>
  )
}

export default Footer