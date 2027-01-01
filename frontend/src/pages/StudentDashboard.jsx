import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function SummaryCard({ title, count }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
      <p className="text-slate-600">{title}</p>
      <h2 className="text-3xl font-bold text-slate-900 mt-2">
        {count}
      </h2>
    </div>
  )
}

function StudentDashboard() {
  return (
    <div className="min-h-screen bg-slate-50">

    <Navbar className="bg-slate-900 text-white px-6 py-5 flex flex-wrap justify-between items-center gap-4">

       <div className="flex flex-wrap items-center gap-6">
        <Link to="/dashboard">Dashboard</Link>
        <a href="#complaints">My Complaints</a>
        <Link to="/login">Logout</Link>
       </div>

    </Navbar>

      <main className="p-6 md:p-10">

        <h1 className="text-3xl font-bold text-slate-900">
          Welcome, Student!
        </h1>

        <p className="text-slate-600 mt-2">
          Report campus issues and track your complaints.
        </p>

        <Link
          to="/report-complaint"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg mt-6"
        >
          + Report a Complaint
        </Link>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">

          <SummaryCard title="Total Complaints" count={6} />
          <SummaryCard title="Pending" count={2} />
          <SummaryCard title="In Progress" count={1} />
          <SummaryCard title="Resolved" count={2} />

        </div>

        <section id="complaints" className="mt-10">

          <h2 className="text-2xl font-bold text-slate-900 mb-5">
            Recent Complaints
          </h2>

          <div className="overflow-x-auto bg-white rounded-xl border border-slate-200">

            <table className="w-full min-w-150 text-left">

              <thead className="bg-slate-100">
                <tr>
                  <th className="p-4">Complaint</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>

              <tbody>

                <tr className="border-t border-slate-200">
                  <td className="p-4">Fan not working</td>
                  <td className="p-4">Electrical</td>
                  <td className="p-4">Room 101</td>
                  <td className="p-4">
                    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">
                      Pending
                    </span>
                  </td>
                </tr>

                <tr className="border-t border-slate-200">
                  <td className="p-4">Wi-Fi issue</td>
                  <td className="p-4">Network</td>
                  <td className="p-4">Library</td>
                  <td className="p-4">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                      Resolved
                    </span>
                  </td>
                </tr>

              </tbody>

            </table>

          </div>

        </section>

      </main>
      
      <Footer />

    </div>
  )
}

export default StudentDashboard