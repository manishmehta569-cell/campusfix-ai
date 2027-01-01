import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import StudentDashboard from './pages/StudentDashboard'
import AdminDashboard from './pages/AdminDashboard'
import ReportComplaint from './pages/ReportComplaint'
import Setting from './pages/Setting'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<StudentDashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />     
        <Route path="/report-complaint" element={<ReportComplaint />} />
        <Route path="/settings" element={<Setting />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App