import { Link } from 'react-router-dom'

function Setting() {

  function handleSubmit(e) {
    e.preventDefault()
    alert('Demo only. Settings will be saved after backend integration.')
  }

  return (
    <div className="min-h-screen bg-slate-50">

      <nav className="bg-slate-900 text-white px-6 py-5 flex flex-wrap justify-between items-center gap-4">

        <h1 className="text-2xl font-bold">
          CampusFix AI
        </h1>

        <div className="flex items-center gap-6">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/settings">Settings</Link>
          <Link to="/login">Logout</Link>
        </div>

      </nav>

      <main className="max-w-4xl mx-auto px-6 py-10">

        <h1 className="text-3xl font-bold text-slate-900">
          Settings
        </h1>

        <p className="text-slate-600 mt-2">
          Manage your profile and account.
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-slate-200 shadow-sm rounded-xl p-6 mt-6 space-y-5"
        >

          <h2 className="text-xl font-bold text-slate-900">
            Profile Information
          </h2>

          <div>
            <label htmlFor="fullName" className="block font-medium mb-2">
              Full Name
            </label>

            <input
              id="fullName"
              type="text"
              placeholder="Your name"
              className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label htmlFor="email" className="block font-medium mb-2">
              Email Address (read-only)
            </label>

            <input
              id="email"
              type="email"
              value="student@example.com"
              className="w-full bg-slate-100 text-slate-600 border border-slate-300 rounded-lg px-4 py-3"
              readOnly
            />
          </div>

          <hr className="border-slate-200" />

          <h2 className="text-xl font-bold text-slate-900">
            Change Password
          </h2>

          <div>
            <label htmlFor="currentPassword" className="block font-medium mb-2">
              Current Password
            </label>

            <input
              id="currentPassword"
              type="password"
              placeholder="Enter current password"
              className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="newPassword" className="block font-medium mb-2">
              New Password
            </label>

            <input
              id="newPassword"
              type="password"
              placeholder="Enter new password"
              className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex justify-end pt-4">

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-6 py-3"
            >
              Save Changes
            </button>

          </div>

        </form>

      </main>

    </div>
  )
}

export default Setting