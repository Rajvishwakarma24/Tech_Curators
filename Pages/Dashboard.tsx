import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  MessageSquare, 
  TrendingUp, 
  Target,
  ArrowRight,
  Eye,
  ThumbsUp
} from 'lucide-react';
import StatsCard from '../components/StatsCard';
import RecentCampaigns from '../components/RecentCampaigns';
import TopProspects from '../components/TopProspects';

const Dashboard: React.FC = () => {
  const stats = [
    {
      title: 'Active Prospects',
      value: '2,847',
      change: '+12%',
      changeType: 'increase' as const,
      icon: Users,
      color: 'blue'
    },
    {
      title: 'Messages Sent',
      value: '1,234',
      change: '+8%',
      changeType: 'increase' as const,
      icon: MessageSquare,
      color: 'teal'
    },
    {
      title: 'Response Rate',
      value: '24%',
      change: '+3%',
      changeType: 'increase' as const,
      icon: TrendingUp,
      color: 'orange'
    },
    {
      title: 'Active Campaigns',
      value: '12',
      change: '0',
      changeType: 'neutral' as const,
      icon: Target,
      color: 'purple'
    },
  ];

  const quickActions = [
    {
      title: 'Create Campaign',
      description: 'Set up a new outreach campaign',
      link: '/campaigns/new',
      icon: Target,
      color: 'blue'
    },
    {
      title: 'Analyze Prospects',
      description: 'Review and score potential leads',
      link: '/prospects',
      icon: Eye,
      color: 'teal'
    },
    {
      title: 'Compose Messages',
      description: 'Generate personalized outreach',
      link: '/messages',
      icon: MessageSquare,
      color: 'orange'
    },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Sales Dashboard</h1>
        <p className="text-gray-600">Track your LinkedIn outreach performance and manage campaigns</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Link
                key={index}
                to={action.link}
                className="group p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-center mb-3">
                  <div className={`p-2 rounded-lg bg-${action.color}-100 text-${action.color}-600`}>
                    <Icon size={20} />
                  </div>
                  <ArrowRight className="ml-auto text-gray-400 group-hover:text-blue-600 transition-colors" size={16} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{action.title}</h3>
                <p className="text-sm text-gray-600">{action.description}</p>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentCampaigns />
        <TopProspects />
      </div>
    </div>
  );
};

export default Dashboard;