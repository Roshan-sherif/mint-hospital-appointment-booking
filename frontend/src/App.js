import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AuthLayout from './layouts/AuthLayout'
import MainLayout from './layouts/MainLayout'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import ForgotPassword from './pages/auth/ForgotPassword'
import PatientDashboard from './pages/patient/Dashboard'
import DoctorDashboard from './pages/doctor/Dashboard'
import AdminDashboard from './pages/admin/Dashboard'
import { Toaster } from 'react-hot-toast'

function App() {
  return (
    <div>
    <BrowserRouter>
      <Toaster position="top-right" />
      <Routes>
        {/* Auth Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Route>

        {/* Patient Routes */}
        <Route path="/patient" element={<MainLayout />}>
          <Route index element={<PatientDashboard />} />
        </Route>

        {/* Doctor Routes */}
        <Route path="/doctor" element={<MainLayout />}>
          <Route index element={<DoctorDashboard />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={<MainLayout />}>
          <Route index element={<AdminDashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
    <div className="p-6 max-w-sm mx-auto bg-white rounded-xl shadow-lg">
  <h1 className="text-2xl font-bold text-mint-600">Tailwind Test</h1>
  <p className="text-gray-600">If styled properly, this confirms Tailwind is working</p>
  <button className="px-4 py-2 bg-mint-500 text-white rounded-lg hover:bg-mint-600">
    Test Button
  </button>
  <p className="text-mint-500">This should be mint-colored (hex #14b8a6)</p>
<p className="text-mint-600">This should be darker mint (hex #0d9488)</p>
<p className="text-red-500">This should be Tailwind's default red</p>

</div>
    </div>
    
  )
}

export default App