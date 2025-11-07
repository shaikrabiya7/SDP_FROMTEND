import { Link, useLocation } from 'react-router-dom'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  Users,
  Vote,
  BarChart3,
  Settings,
  UserCheck,
  Activity,
} from 'lucide-react'
import { motion } from 'framer-motion'

export function Sidebar({ role, isOpen, onClose }) {
  const location = useLocation()

  const voterLinks = [
    { to: '/voter/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/voter/candidates', icon: Users, label: 'Candidates' },
    { to: '/voter/vote', icon: Vote, label: 'Vote Now' },
  ]

  const adminLinks = [
    { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Overview' },
    { to: '/admin/candidates', icon: Users, label: 'Manage Candidates' },
    { to: '/admin/voters', icon: UserCheck, label: 'Approve Voters' },
    { to: '/admin/results', icon: BarChart3, label: 'Monitor Results' },
    { to: '/admin/logs', icon: Activity, label: 'System Logs' },
    { to: '/admin/settings', icon: Settings, label: 'Settings' },
  ]

  const links = role === 'voter' ? voterLinks : adminLinks

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          x: isOpen ? 0 : -280,
        }}
        className={cn(
          'fixed left-0 top-16 h-[calc(100vh-4rem)] w-[280px] bg-white shadow-lg z-50 transition-transform duration-300 lg:translate-x-0',
          'border-r border-gray-200'
        )}
      >
        <nav className="p-4 space-y-2">
          {links.map((link) => {
            const Icon = link.icon
            const isActive = location.pathname === link.to

            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={onClose}
                className={cn(
                  'flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200',
                  isActive
                    ? 'bg-primary text-white shadow-md'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-primary'
                )}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{link.label}</span>
              </Link>
            )
          })}
        </nav>
      </motion.aside>
    </>
  )
}

