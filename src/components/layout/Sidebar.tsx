import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { 
  Home, 
  GraduationCap, 
  Settings, 
  BookOpen, 
  FileText, 
  Users 
} from 'lucide-react'
import { clsx } from 'clsx'

const Sidebar: React.FC = () => {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) return null

  const studentNavigation = [
    { name: 'Dashboard', href: '/student', icon: Home },
    { name: 'My Semester', href: `/semester/${user.semester}`, icon: GraduationCap },
    { name: 'All Resources', href: '/student/resources', icon: BookOpen },
  ]

  const adminNavigation = [
    { name: 'Dashboard', href: '/admin', icon: Home },
    { name: 'Manage Resources', href: '/admin/resources', icon: FileText },
    { name: 'Manage Users', href: '/admin/users', icon: Users },
    { name: 'Settings', href: '/admin/settings', icon: Settings },
  ]

  const navigation = user.role === 'admin' ? adminNavigation : studentNavigation

  return (
    <div className="w-64 bg-white shadow-sm border-r border-gray-200 h-screen sticky top-16">
      <nav className="mt-8 px-4">
        <ul className="space-y-2">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href
            return (
              <li key={item.name}>
                <Link
                  to={item.href}
                  className={clsx(
                    'flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors',
                    isActive
                      ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  )}
                >
                  <item.icon className={clsx('mr-3 h-5 w-5', isActive ? 'text-primary-500' : 'text-gray-400')} />
                  {item.name}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}

export default Sidebar