import React from 'react'
import { 
  Users, 
  FileText, 
  Upload, 
  TrendingUp, 
  Eye, 
  Download,
  Plus
} from 'lucide-react'

const AdminDashboard: React.FC = () => {
  const stats = [
    { label: 'Total Students', value: '1,234', icon: Users, color: 'text-blue-500' },
    { label: 'Total Resources', value: '456', icon: FileText, color: 'text-green-500' },
    { label: 'This Month Uploads', value: '89', icon: Upload, color: 'text-purple-500' },
    { label: 'Total Downloads', value: '12.5K', icon: Download, color: 'text-orange-500' },
  ]

  const recentUploads = [
    {
      id: '1',
      title: 'Advanced Java Programming Notes',
      semester: 6,
      subject: 'Computer Science',
      uploadedBy: 'Dr. Smith',
      uploadedAt: '2 hours ago',
      downloads: 23
    },
    {
      id: '2',
      title: 'Machine Learning Lab Manual',
      semester: 7,
      subject: 'Computer Science',
      uploadedBy: 'Prof. Johnson',
      uploadedAt: '1 day ago',
      downloads: 45
    },
    {
      id: '3',
      title: 'Digital Electronics Question Bank',
      semester: 4,
      subject: 'Electronics',
      uploadedBy: 'Dr. Wilson',
      uploadedAt: '2 days ago',
      downloads: 67
    }
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600">Manage study resources and monitor usage</p>
        </div>
        <button className="btn-primary flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Upload Resource</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="card p-6">
            <div className="flex items-center">
              <stat.icon className={`h-8 w-8 ${stat.color}`} />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Uploads */}
        <div className="card">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Recent Uploads</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentUploads.map((upload) => (
                <div key={upload.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0">
                      <FileText className="h-8 w-8 text-blue-500" />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-900">{upload.title}</h4>
                      <p className="text-sm text-gray-500">
                        Semester {upload.semester} • {upload.subject}
                      </p>
                      <p className="text-xs text-gray-400">
                        By {upload.uploadedBy} • {upload.uploadedAt}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <Eye className="h-4 w-4" />
                    <span>{upload.downloads}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Usage Analytics */}
        <div className="card">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Usage Analytics</h3>
          </div>
          <div className="p-6">
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Most Downloaded Subject</span>
                  <span className="font-medium text-gray-900">Computer Science</span>
                </div>
                <div className="mt-1 w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Active Semester</span>
                  <span className="font-medium text-gray-900">Semester 6</span>
                </div>
                <div className="mt-1 w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Peak Usage Time</span>
                  <span className="font-medium text-gray-900">2 PM - 6 PM</span>
                </div>
                <div className="mt-1 w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Growth This Month</span>
                  <div className="flex items-center space-x-1 text-green-600">
                    <TrendingUp className="h-4 w-4" />
                    <span className="text-sm font-medium">+24%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard