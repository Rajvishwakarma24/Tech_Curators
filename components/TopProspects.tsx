import React from 'react';
import { Star, Building, MapPin } from 'lucide-react';

const TopProspects: React.FC = () => {
  const prospects = [
    {
      name: 'Emily Johnson',
      title: 'VP of Sales',
      company: 'GrowthCorp',
      location: 'New York, NY',
      score: 98,
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=80&h=80&fit=crop&auto=compress'
    },
    {
      name: 'Michael Zhang',
      title: 'Head of Marketing',
      company: 'InnovateLabs',
      location: 'San Francisco, CA',
      score: 96,
      avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?w=80&h=80&fit=crop&auto=compress'
    },
    {
      name: 'Priya Sharma',
      title: 'Chief People Officer',
      company: 'NextGen Systems',
      location: 'Bangalore, India',
      score: 94,
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?w=80&h=80&fit=crop&auto=compress'
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Top Prospects</h2>
        <Star className="w-5 h-5 text-gray-400" />
      </div>

      <div className="space-y-4">
        {prospects.map((prospect, index) => (
          <div key={index} className="flex items-center p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
            <img
              src={prospect.avatar}
              alt={prospect.name}
              className="w-12 h-12 rounded-full object-cover mr-4"
            />
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-medium text-gray-900 truncate">{prospect.name}</h3>
                <div className="flex items-center text-green-600 text-sm font-medium">
                  <Star className="w-3 h-3 mr-1" />
                  {prospect.score}
                </div>
              </div>
              
              <div className="space-y-1 text-sm text-gray-600">
                <div className="flex items-center">
                  <Building className="w-3 h-3 mr-1" />
                  <span className="truncate">{prospect.title} at {prospect.company}</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-3 h-3 mr-1" />
                  <span>{prospect.location}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopProspects;