import { Link, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/AuthContext'
import { Menu, X, Shield, LogOut } from 'lucide-react'
import { motion } from 'framer-motion'

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { user, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/')
    setIsMobileMenuOpen(false)
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass shadow-md'
          : 'bg-gradient-to-r from-primary to-secondary'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Shield className="h-8 w-8 text-white" />
            <span className="text-xl font-heading font-bold text-white">
              Election Portal
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {!isAuthenticated ? (
              <>
                <Link
                  to="/"
                  className="text-white hover:text-gray-200 transition-colors font-medium"
                >
                  Home
                </Link>
                <Link
                  to="/candidates"
                  className="text-white hover:text-gray-200 transition-colors font-medium"
                >
                  Candidates
                </Link>
                <Link
                  to="/results"
                  className="text-white hover:text-gray-200 transition-colors font-medium"
                >
                  Results
                </Link>
                <Link
                  to="/contact"
                  className="text-white hover:text-gray-200 transition-colors font-medium"
                >
                  Contact
                </Link>
                <Link to="/register">
                  <Button variant="ghost" className="text-white hover:bg-white/20">
                    Register
                  </Button>
                </Link>
                <Link to="/login">
                  <Button variant="outline" className="bg-white text-primary hover:bg-gray-100">
                    Login
                  </Button>
                </Link>
              </>
            ) : (
              <>
                <span className="text-white font-medium">
                  Welcome, {user?.name}
                </span>
                {user?.role === 'voter' ? (
                  <Link to="/voter/dashboard">
                    <Button variant="outline" className="bg-white text-primary hover:bg-gray-100">
                      Dashboard
                    </Button>
                  </Link>
                ) : (
                  <Link to="/admin/dashboard">
                    <Button variant="outline" className="bg-white text-primary hover:bg-gray-100">
                      Admin Panel
                    </Button>
                  </Link>
                )}
                <Button
                  variant="ghost"
                  onClick={handleLogout}
                  className="text-white hover:bg-white/20"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden py-4 space-y-4"
          >
            {!isAuthenticated ? (
              <>
                <Link
                  to="/"
                  className="block text-white hover:text-gray-200 transition-colors font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Home
                </Link>
                <Link
                  to="/candidates"
                  className="block text-white hover:text-gray-200 transition-colors font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Candidates
                </Link>
                <Link
                  to="/results"
                  className="block text-white hover:text-gray-200 transition-colors font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Results
                </Link>
                <Link
                  to="/contact"
                  className="block text-white hover:text-gray-200 transition-colors font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Contact
                </Link>
                <Link to="/register" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="ghost" className="w-full text-white hover:bg-white/20">
                    Register
                  </Button>
                </Link>
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full bg-white text-primary">
                    Login
                  </Button>
                </Link>
              </>
            ) : (
              <>
                <span className="block text-white font-medium">
                  Welcome, {user?.name}
                </span>
                {user?.role === 'voter' ? (
                  <Link
                    to="/voter/dashboard"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Button variant="outline" className="w-full bg-white text-primary">
                      Dashboard
                    </Button>
                  </Link>
                ) : (
                  <Link
                    to="/admin/dashboard"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Button variant="outline" className="w-full bg-white text-primary">
                      Admin Panel
                    </Button>
                  </Link>
                )}
                <Button
                  variant="ghost"
                  onClick={handleLogout}
                  className="w-full text-white hover:bg-white/20"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </>
            )}
          </motion.div>
        )}
      </div>
    </motion.nav>
  )
}

