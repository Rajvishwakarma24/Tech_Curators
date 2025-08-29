import React, { useState } from 'react';
import { Search, Filter, Users, Star, MapPin, Building, Briefcase, MessageSquare } from 'lucide-react';
import Button from '../components/Button';
import ProspectCard from '../components/ProspectCard';

const ProspectAnalyzer: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const prospects = [
    {
      id: '1',
      name: 'Anjali Mehta',
      title: 'HR Manager',
      company: 'HirePulse',
      location: 'Mumbai, India',
      score: 95,
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?w=150&h=150&fit=crop&auto=compress',
      insights: ['Recently posted about hybrid hiring', 'Connected to 3 mutual contacts', 'Active in HR communities'],
      recentActivity: 'Posted about "Future of Remote Hiring" 2 days ago',
      connectionLevel: '2nd',
      messagePreview: "Hi Anjali, loved your recent post on hybrid hiring. I work with startups helping HRs simplify onboarding with our AI tool. Thought it could be a great fit — open to a quick chat?"
    },
    {
      id: '2',
      name: 'David Chen',
      title: 'CTO',
      company: 'TechFlow Inc',
      location: 'San Francisco, CA',
      score: 89,
      avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?w=150&h=150&fit=crop&auto=compress',
      insights: ['Company recently raised Series A', 'Tech stack includes React/Node', 'Looking for automation tools'],
      recentActivity: 'Shared article about "AI in Software Development" 1 week ago',
      connectionLevel: '1st',
      messagePreview: "Hi David, congrats on the Series A! Noticed TechFlow is scaling fast. Our automation platform could help streamline your development workflows. Worth a brief chat?"
    },
    {
      id: '3',
      name: 'Sarah Rodriguez',
      title: 'Growth Marketing Lead',
      company: 'ScaleUp Solutions',
      location: 'Austin, TX',
      score: 82,
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=150&h=150&fit=crop&auto=compress',
      insights: ['Active in growth marketing groups', 'Recently changed roles', 'Interested in conversion optimization'],
      recentActivity: 'Commented on growth hacking strategies 3 days ago',
      connectionLevel: '2nd',
      messagePreview: "Hi Sarah, saw your insights on conversion optimization in the Growth Marketing group. We've helped similar companies increase conversions by 40%. Would love to share our approach!"
    }
  ];

  const filters = [
    { value: 'all', label: 'All Prospects', count: prospects.length },
    { value: 'high-score', label: 'High Score (90+)', count: 1 },
    { value: 'recent-activity', label: 'Recent Activity', count: 3 },
    { value: 'mutual-connections', label: 'Mutual Connections', count: 2 }
  ];

  const filteredProspects = prospects.filter(prospect => {
    const matchesSearch = prospect.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         prospect.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         prospect.title.toLowerCase().includes(searchTerm.toLowerCase());
    
    let matchesFilter = true;
    if (selectedFilter === 'high-score') {
      matchesFilter = prospect.score >= 90;
    }
    
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <div className="p-3 bg-teal-100 rounded-lg mr-4">
            <Users className="w-6 h-6 text-teal-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Prospect Analyzer</h1>
            <p className="text-gray-600">AI-powered prospect scoring and insights</p>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search prospects by name, company, or title..."
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex gap-2 overflow-x-auto">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setSelectedFilter(filter.value)}
                className={`
                  px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200
                  ${selectedFilter === filter.value
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }
                `}
              >
                {filter.label}
                <span className="ml-2 text-xs opacity-75">({filter.count})</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Summary */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <p className="text-gray-600">
            Found <span className="font-semibold text-gray-900">{filteredProspects.length}</span> prospects
          </p>
          <Button size="sm" className="flex items-center">
            <Filter className="w-4 h-4 mr-2" />
            Advanced Filters
          </Button>
        </div>
      </div>

      {/* Prospects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredProspects.map((prospect) => (
          <ProspectCard key={prospect.id} prospect={prospect} />
        ))}
      </div>
    </div>
  );
};

export default ProspectAnalyzer;