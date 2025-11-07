import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from '@/context/AuthContext'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Toaster } from '@/components/ui/toaster'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { DashboardLayout } from '@/components/layout/DashboardLayout'

// Public Pages
import { Home } from '@/pages/Home'
import { Candidates } from '@/pages/Candidates'
import { Results } from '@/pages/Results'
import { Contact } from '@/pages/Contact'
import { Login } from '@/pages/Login'
import { Registration } from '@/pages/Registration'

// Voter Pages
import { VoterDashboard } from '@/pages/voter/VoterDashboard'
import { VoterVote } from '@/pages/voter/VoterVote'
import { VoterCandidates } from '@/pages/voter/VoterCandidates'
import { VerificationSelection } from '@/pages/voter/VerificationSelection'
import { VerificationForm } from '@/pages/voter/VerificationForm'
import { VerificationSuccess } from '@/pages/voter/VerificationSuccess'
import { VerificationFailed } from '@/pages/voter/VerificationFailed'

// Admin Pages
import { AdminDashboard } from '@/pages/admin/AdminDashboard'
import { AdminCandidates } from '@/pages/admin/AdminCandidates'
import { AdminVoters } from '@/pages/admin/AdminVoters'
import { AdminResults } from '@/pages/admin/AdminResults'
import { AdminLogs } from '@/pages/admin/AdminLogs'
import { AdminSettings } from '@/pages/admin/AdminSettings'

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/candidates" element={<Candidates />} />
              <Route path="/results" element={<Results />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Registration />} />

              {/* Voter Verification Routes (Outside Dashboard Layout) */}
              <Route
                path="/voter/verify"
                element={
                  <ProtectedRoute requiredRole="voter">
                    <VerificationSelection />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/voter/verify/:method"
                element={
                  <ProtectedRoute requiredRole="voter">
                    <VerificationForm />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/voter/verify/success"
                element={
                  <ProtectedRoute requiredRole="voter">
                    <VerificationSuccess />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/voter/verify/failed"
                element={
                  <ProtectedRoute requiredRole="voter">
                    <VerificationFailed />
                  </ProtectedRoute>
                }
              />

              {/* Voter Routes (Inside Dashboard Layout) */}
              <Route
                path="/voter/*"
                element={
                  <ProtectedRoute requiredRole="voter">
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="dashboard" element={<VoterDashboard />} />
                <Route path="vote" element={<VoterVote />} />
                <Route path="candidates" element={<VoterCandidates />} />
              </Route>

              {/* Admin Routes */}
              <Route
                path="/admin/*"
                element={
                  <ProtectedRoute requiredRole="admin">
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="candidates" element={<AdminCandidates />} />
                <Route path="voters" element={<AdminVoters />} />
                <Route path="results" element={<AdminResults />} />
                <Route path="logs" element={<AdminLogs />} />
                <Route path="settings" element={<AdminSettings />} />
              </Route>

              {/* Catch all */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
          <Toaster />
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App

