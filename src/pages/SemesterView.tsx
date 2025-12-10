import React from 'react'
import { useParams } from 'react-router-dom'
import { 
  BookOpen, 
  FileText, 
  Download, 
  Clock, 
  Search,
  Filter
} from 'lucide-react'

const SemesterView: React.FC = () => {
  const { semesterId } = useParams<{ semesterId: string }>()

  const subjects = [
    {
      id: '1',
      name: 'Data Structures and Algorithms',
      code: 'CS301',
      resources: 24,
      lastUpdated: '2 days ago'
    },
    {
      id: '2',
      name: 'Database Management Systems',
      code: 'CS302',
      resources: 18,
      lastUpdated: '1 week ago'
    },
    {
      id: '3',
      name: 'Software Engineering',
      code: 'CS303',
      resources: 32,
      lastUpdated: '3 days ago'
    },
    {
      id: '4',
      name: 'Computer Networks',
      code: 'CS304',
      resources: 15,
      lastUpdated: '5 days ago'
    },
    {
      id: '5',
      name: 'Operating Systems',
      code: 'CS305',
      resources: 21,
      lastUpdated: '1 day ago'
    },
    {
      id: '6',
      name: 'Web Technologies',
      code: 'CS306',
      resources: 28,
      lastUpdated: '4 days ago'
    }
  ]

  const recentResources = [
    {
      id: '1',
      title: 'Binary Trees Implementation Guide',
      subject: 'Data Structures and Algorithms',
      type: 'PDF',
      size: '2.4 MB',
      uploadedAt: '2 hours ago',
      downloads: 45
    },
    {
      id: '2',
      title: 'SQL Query Optimization Techniques',
      subject: 'Database Management Systems',
      type: 'PDF',
      size: '1.8 MB',
      uploadedAt: '1 day ago',
      downloads: 67
    },
    {
      id: '3',
      title: 'Agile Development Methodology Notes',
      subject: 'Software Engineering',
      type: 'PDF',
      size: '3.2 MB',
      uploadedAt: '2 days ago',
      downloads: 89
    }
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Semester {semesterId}</h1>
          <p className="text-gray-600">Computer Science Engineering</p>
        </div>
        <div className="flex space-x-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search resources..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
          <button className="btn-secondary flex items-center space-x-2">
            <Filter className="h-4 w-4" />
            <span>Filter</span>
          </button>
        </div>
      </div>

      {/* Subjects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subjects.map((subject) => (
          <div key={subject.id} className="card p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {subject.name}
                </h3>
                <p className="text-sm text-gray-500 mb-3">{subject.code}</p>
                
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <FileText className="h-4 w-4" />
                    <span>{subject.resources} resources</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{subject.lastUpdated}</span>
                  </div>
                </div>
              </div>
              <BookOpen className="h-6 w-6 text-primary-500" />
            </div>
          </div>
        ))}
      </div>

      {/* Recent Resources */}
      <div className="card">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Recently Added Resources</h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {recentResources.map((resource) => (
              <div key={resource.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <FileText className="h-10 w-10 text-red-500" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-900">{resource.title}</h4>
                    <p className="text-sm text-gray-500">{resource.subject}</p>
                    <div className="flex items-center space-x-2 text-xs text-gray-400 mt-1">
                      <span>{resource.type}</span>
                      <span>•</span>
                      <span>{resource.size}</span>
                      <span>•</span>
                      <Clock className="h-3 w-3" />
                      <span>{resource.uploadedAt}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-sm text-gray-500">
                    <Download className="h-4 w-4 inline mr-1" />
                    {resource.downloads}
                  </div>
                  <button className="btn-primary">
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SemesterView