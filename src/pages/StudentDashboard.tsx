import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { 
  BookOpen, 
  FileText, 
  Download, 
  Clock, 
  TrendingUp 
} from 'lucide-react'

const StudentDashboard: React.FC = () => {
  const { user } = useAuth()

  const recentResources = [
    {
      id: '1',
      title: 'Data Structures and Algorithms Notes',
      subject: 'Computer Science',
      type: 'PDF',
      uploadedAt: '2 hours ago',
      downloads: 156
    },
    {
      id: '2',
      title: 'Database Management Systems Lab Manual',
      subject: 'Computer Science',
      type: 'PDF',
      uploadedAt: '1 day ago',
      downloads: 89
    },
    {
      id: '3',
      title: 'Software Engineering Question Bank',
      subject: 'Computer Science',
      type: 'PDF',
      uploadedAt: '3 days ago',
      downloads: 203
    }
  ]

  const subjects = [
    { name: 'Data Structures', resources: 24, color: 'bg-blue-500' },
    { name: 'Database Systems', resources: 18, color: 'bg-green-500' },
    { name: 'Software Engineering', resources: 32, color: 'bg-purple-500' },
    { name: 'Computer Networks', resources: 15, color: 'bg-orange-500' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome back, {user?.name}</h1>
          <p className="text-gray-600">
            Semester {user?.semester} • {user?.department}
          </p>
        </div>
        <Link to={`/semester/${user?.semester}`} className="btn-primary">
          View My Semester
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="flex items-center">
            <BookOpen className="h-8 w-8 text-blue-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Resources</p>
              <p className="text-2xl font-bold text-gray-900">89</p>
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center">
            <Download className="h-8 w-8 text-green-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Downloads</p>
              <p className="text-2xl font-bold text-gray-900">156</p>
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center">
            <FileText className="h-8 w-8 text-purple-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Subjects</p>
              <p className="text-2xl font-bold text-gray-900">8</p>
            </div>
          </div>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center">
            <TrendingUp className="h-8 w-8 text-orange-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">This Week</p>
              <p className="text-2xl font-bold text-gray-900">12</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Resources */}
        <div className="card">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Recent Resources</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentResources.map((resource) => (
                <div key={resource.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0">
                      <FileText className="h-8 w-8 text-red-500" />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-900">{resource.title}</h4>
                      <p className="text-sm text-gray-500">{resource.subject}</p>
                      <div className="flex items-center space-x-2 text-xs text-gray-400">
                        <Clock className="h-3 w-3" />
                        <span>{resource.uploadedAt}</span>
                        <span>•</span>
                        <span>{resource.downloads} downloads</span>
                      </div>
                    </div>
                  </div>
                  <button className="text-primary-600 hover:text-primary-700 transition-colors">
                    <Download className="h-5 w-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Subjects Overview */}
        <div className="card">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Subjects Overview</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {subjects.map((subject, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded ${subject.color}`}></div>
                    <span className="text-sm font-medium text-gray-900">{subject.name}</span>
                  </div>
                  <div className="text-sm text-gray-500">
                    {subject.resources} resources
                  </div>
                </div>
              ))}
            </div>
            <Link 
              to={`/semester/${user?.semester}`}
              className="block mt-4 text-center text-primary-600 hover:text-primary-700 transition-colors text-sm font-medium"
            >
              View All Subjects →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StudentDashboard