import { Navigate, Route, Routes } from 'react-router-dom'
import { useApp } from './context/AppContext.jsx'
import { homePathForRole } from './data/modules.js'
import ProtectedRoute from './components/ProtectedRoute.jsx'

import Login from './pages/Login.jsx'
import Unauthorized from './pages/Unauthorized.jsx'
import AdminHome from './pages/admin/AdminHome.jsx'
import VesselsHome from './pages/vessels/VesselsHome.jsx'
import DistributionHome from './pages/distribution/DistributionHome.jsx'
import StationHome from './pages/station/StationHome.jsx'
import TrafficHome from './pages/traffic/TrafficHome.jsx'
import OversightHome from './pages/oversight/OversightHome.jsx'

// المسار الجذر: يوجّه المستخدم للوحته حسب دوره، أو لشاشة الدخول.
function RootRedirect() {
  const { currentUser } = useApp()
  if (!currentUser) return <Navigate to="/login" replace />
  return <Navigate to={homePathForRole(currentUser.role)} replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RootRedirect />} />
      <Route path="/login" element={<Login />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* المسارات المحمية حسب الدور */}
      <Route
        path="/admin/*"
        element={
          <ProtectedRoute>
            <AdminHome />
          </ProtectedRoute>
        }
      />
      <Route
        path="/vessels/*"
        element={
          <ProtectedRoute>
            <VesselsHome />
          </ProtectedRoute>
        }
      />
      <Route
        path="/distribution/*"
        element={
          <ProtectedRoute>
            <DistributionHome />
          </ProtectedRoute>
        }
      />
      <Route
        path="/station/*"
        element={
          <ProtectedRoute>
            <StationHome />
          </ProtectedRoute>
        }
      />
      <Route
        path="/traffic/*"
        element={
          <ProtectedRoute>
            <TrafficHome />
          </ProtectedRoute>
        }
      />
      <Route
        path="/oversight/*"
        element={
          <ProtectedRoute>
            <OversightHome />
          </ProtectedRoute>
        }
      />

      {/* أي مسار غير معروف */}
      <Route path="*" element={<RootRedirect />} />
    </Routes>
  )
}
