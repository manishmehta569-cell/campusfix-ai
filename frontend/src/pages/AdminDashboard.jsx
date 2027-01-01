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

function AdminDashboard() {

  const complaints = [
    {
      id: 1,
      title: 'Fan not working',
      category: 'Electrical',
      location: 'Room 101',
      status: 'Pending'
    },
    {
      id: 2,
      title: 'Wi-Fi issue',
      category: 'Network',
      location: 'Library',
      status: 'In Progress'
    },
    {
      id: 3,
      title: 'Light not working',
      category: 'Electrical',
      location: 'Block A',
      status: 'Resolved'
    }
  ]

  return (
    <div className="min-h-screen bg-slate-50">

    <Navbar className="bg-slate-900 text-white px-6 py-5 flex flex-wrap justify-between items-center gap-4">

        <div className="flex flex-wrap items-center gap-6">
           <Link to="/admin-dashboard">Dashboard</Link>
           <a href="#complaints">Complaints</a>
           <Link to="/login">Logout</Link>
        </div>

    </Navbar>

      <main className="p-6 md:p-10">

        <h1 className="text-3xl font-bold text-slate-900">
          Welcome, Admin!
        </h1>

        <p className="text-slate-600 mt-2">
          Manage and monitor campus complaints.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">

          <SummaryCard title="Total Complaints" count={12} />
          <SummaryCard title="Pending" count={5} />
          <SummaryCard title="In Progress" count={3} />
          <SummaryCard title="Resolved" count={4} />

        </div>

        <section id="complaints" className="mt-10">

          <h2 className="text-2xl font-bold text-slate-900 mb-5">
            All Complaints
          </h2>

          <div className="overflow-x-auto bg-white rounded-xl border border-slate-200">

            <table className="w-full min-w-200 text-left">
              <thead className="bg-slate-100">
                <tr>
                  <th className="p-4">Complaint</th>
                  <th className="p-4">AI Category</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>

              <tbody>

                {complaints.map((complaint) => (

                  <tr key={complaint.id} className="border-t border-slate-200">

                    <td className="p-4">
                      {complaint.title}
                    </td>

                    <td className="p-4">
                      {complaint.category}
                    </td>

                    <td className="p-4">
                      {complaint.location}
                    </td>

                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full whitespace-nowrap ${
                        complaint.status === 'Pending'
                          ? 'bg-yellow-100 text-yellow-700'
                          : complaint.status === 'In Progress'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-green-100 text-green-700'
                      }`}>
                        {complaint.status}
                      </span>
                    </td>

                    <td className="p-4">
                      <button
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg whitespace-nowrap"
                        onClick={() => alert('Status update will be connected later.')}
                      >
                        Update Status
                      </button>
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </section>

      </main>
      <Footer />
    </div>
  )
}

export default AdminDashboard