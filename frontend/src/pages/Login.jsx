import { Link, useNavigate } from 'react-router-dom'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'

function Login() {
    const navigate = useNavigate()

function handleSubmit(e) {
  e.preventDefault()

  const formData = new FormData(e.currentTarget)
  const role = formData.get('role')

  if (role === 'student') {
    navigate('/dashboard')
  } else if (role === 'admin') {
    navigate('/admin-dashboard')
  }
}
  return (
    <div className="min-h-screen bg-slate-50">

    <Navbar className="bg-slate-900 text-white h-20 flex items-center justify-between px-6">
       <Link to="/" className="hover:text-blue-400">
          Home
       </Link>
    </Navbar>

      <div className="flex justify-center px-4 py-16">

        <div className="bg-white w-full max-w-lg p-8 rounded-xl shadow-md border border-slate-200">

          <h2 className="text-3xl font-bold text-center text-slate-900">
            Login
          </h2>

          <div className="flex justify-center gap-6 mt-8 mb-8">

            <label className="flex items-center gap-2">
             <input type="radio" name="role" value="student" form="loginForm" defaultChecked /> 
              Student
            </label>

            <label className="flex items-center gap-2">
              <input type="radio" name="role" value="admin" form="loginForm" />
              Admin
            </label>

          </div>

          <form id="loginForm" onSubmit={handleSubmit}>

            <label htmlFor="email" className="block font-medium">
              Email Address
            </label>

            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              className="w-full border border-slate-300 rounded-lg p-3 mt-2 mb-5"
              required
            />

            <label htmlFor="password" className="block font-medium">
              Password
            </label>

            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              className="w-full border border-slate-300 rounded-lg p-3 mt-2"
              required
            />

            <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg mt-8 hover:bg-blue-700">
              Login
            </button>

          </form>

          <p className="text-center mt-6 text-slate-600">
            New student? <span className="text-blue-600 font-medium">Sign up</span>
          </p>

        </div>
      </div>
      
      <Footer/>

    </div>
  )
}

export default Login