import { Link } from 'react-router-dom'

function ReportComplaint() {

  function handleSubmit(e) {
    e.preventDefault()
    alert('Demo only. Complaint submission and AI will be connected later.')
  }

  return (
    <div className="min-h-screen bg-slate-50">

      <nav className="bg-slate-900 text-white px-6 py-5 flex flex-wrap justify-between items-center gap-4">

        <h1 className="text-2xl font-bold">
          CampusFix AI
        </h1>

        <div className="flex items-center gap-6">
          <Link to="/dashboard">Dashboard</Link>
          <a href="/dashboard#complaints">My Complaints</a>
          <Link to="/login">Logout</Link>
        </div>

      </nav>

      <main className="max-w-4xl mx-auto px-6 py-10">

        <h1 className="text-3xl font-bold text-slate-900">
          Report a Complaint
        </h1>

        <p className="text-slate-600 mt-2">
          Tell us about the campus issue you are facing.
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-slate-200 shadow-sm rounded-xl p-6 mt-6 space-y-5"
        >

          <div>
            <label htmlFor="title" className="block font-medium mb-2">
              Complaint Title
            </label>

            <input
              id="title"
              type="text"
              placeholder="e.g. Fan not working"
              className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label htmlFor="location" className="block font-medium mb-2">
              Location
            </label>

            <input
              id="location"
              type="text"
              placeholder="e.g. Block A, Room 101"
              className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label htmlFor="description" className="block font-medium mb-2">
              Description
            </label>

            <textarea
              id="description"
              rows="4"
              placeholder="Describe the issue in detail..."
              className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label htmlFor="category" className="block font-medium mb-2">
              AI-suggested Category
            </label>

            <input
              id="category"
              type="text"
              value="Automatically suggested by AI when you submit"
              className="w-full bg-slate-100 text-slate-600 border border-slate-300 rounded-lg px-4 py-3"
              readOnly
            />
          </div>

          <div className="flex flex-wrap justify-end gap-4 pt-4">

            <Link
              to="/dashboard"
              className="border border-slate-300 rounded-lg px-6 py-3 hover:bg-slate-100"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-6 py-3"
            >
              Submit Complaint
            </button>

          </div>

        </form>

      </main>

    </div>
  )
}

export default ReportComplaint