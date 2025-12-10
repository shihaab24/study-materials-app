import React from 'react'
import { useParams } from 'react-router-dom'
import { 
  FileText, 
  Download, 
  Eye, 
  Share2, 
  Clock, 
  User,
  Tag,
  ArrowLeft
} from 'lucide-react'
import { Link } from 'react-router-dom'

const ResourceView: React.FC = () => {
  const { resourceId } = useParams<{ resourceId: string }>()

  const resource = {
    id: resourceId,
    title: 'Advanced Data Structures and Algorithm Analysis',
    description: 'Comprehensive notes covering advanced data structures including B-trees, Red-Black trees, Graph algorithms, Dynamic Programming techniques, and complexity analysis. This document includes practical examples, code implementations, and exercise problems.',
    subject: 'Data Structures and Algorithms',
    semester: 5,
    type: 'PDF',
    size: '4.2 MB',
    pages: 89,
    uploadedBy: 'Dr. Sarah Johnson',
    uploadedAt: '2024-01-15',
    downloads: 234,
    views: 1567,
    tags: ['Data Structures', 'Algorithms', 'Trees', 'Graphs', 'Dynamic Programming'],
    relatedResources: [
      {
        id: '2',
        title: 'Algorithm Implementation Examples',
        type: 'PDF',
        downloads: 156
      },
      {
        id: '3',
        title: 'Data Structure Visualization Guide',
        type: 'PDF',
        downloads: 98
      },
      {
        id: '4',
        title: 'Complexity Analysis Cheat Sheet',
        type: 'PDF',
        downloads: 187
      }
    ]
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center space-x-4">
        <Link to={`/semester/${resource.semester}`} className="flex items-center text-primary-600 hover:text-primary-700 transition-colors">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Semester {resource.semester}
        </Link>
      </div>

      {/* Resource Header */}
      <div className="card p-8">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-4">
              <FileText className="h-12 w-12 text-red-500" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{resource.title}</h1>
                <p className="text-gray-600">{resource.subject} • Semester {resource.semester}</p>
              </div>
            </div>
            
            <p className="text-gray-700 mb-6 leading-relaxed">
              {resource.description}
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{resource.downloads}</div>
                <div className="text-sm text-gray-500">Downloads</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{resource.views}</div>
                <div className="text-sm text-gray-500">Views</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{resource.pages}</div>
                <div className="text-sm text-gray-500">Pages</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{resource.size}</div>
                <div className="text-sm text-gray-500">File Size</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {resource.tags.map((tag, index) => (
                <span key={index} className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-700">
                  <Tag className="h-3 w-3 mr-1" />
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-4">
          <button className="btn-primary flex items-center space-x-2">
            <Download className="h-4 w-4" />
            <span>Download ({resource.type})</span>
          </button>
          <button className="btn-secondary flex items-center space-x-2">
            <Eye className="h-4 w-4" />
            <span>Preview</span>
          </button>
          <button className="btn-secondary flex items-center space-x-2">
            <Share2 className="h-4 w-4" />
            <span>Share</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Resource Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Preview Section */}
          <div className="card">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Document Preview</h3>
            </div>
            <div className="p-6">
              <div className="bg-gray-100 rounded-lg h-96 flex items-center justify-center">
                <div className="text-center">
                  <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">PDF Preview</p>
                  <button className="btn-primary">
                    Open Full Preview
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Resource Info */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Resource Information</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-sm">
                <User className="h-4 w-4 text-gray-400" />
                <span className="text-gray-600">Uploaded by:</span>
                <span className="font-medium text-gray-900">{resource.uploadedBy}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Clock className="h-4 w-4 text-gray-400" />
                <span className="text-gray-600">Date:</span>
                <span className="font-medium text-gray-900">{resource.uploadedAt}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <FileText className="h-4 w-4 text-gray-400" />
                <span className="text-gray-600">Format:</span>
                <span className="font-medium text-gray-900">{resource.type}</span>
              </div>
            </div>
          </div>

          {/* Related Resources */}
          <div className="card">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Related Resources</h3>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                {resource.relatedResources.map((related) => (
                  <Link
                    key={related.id}
                    to={`/resource/${related.id}`}
                    className="block p-3 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <FileText className="h-6 w-6 text-gray-400" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {related.title}
                        </p>
                        <p className="text-xs text-gray-500">
                          {related.downloads} downloads
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResourceView