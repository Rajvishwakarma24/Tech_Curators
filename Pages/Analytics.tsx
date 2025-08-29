import React from 'react';
import { BarChart3, TrendingUp, Users, MessageSquare, Eye, ThumbsUp } from 'lucide-react';
import AnalyticsCard from '../components/AnalyticsCard';
import CampaignChart from '../components/CampaignChart';
import ResponseTimeChart from '../components/ResponseTimeChart';

const Analytics: React.FC = () => {
  const metrics = [
    {
      title: 'Total Outreach',
      value: '3,247',
      change: '+18%',
      changeType: 'increase' as const,
      icon: MessageSquare,
      description: 'Messages sent this month'
    },
    {
      title: 'Profile Views',
      value: '1,892',
      change: '+24%',
      changeType: 'increase' as const,
      icon: Eye,
      description: 'Prospect profiles viewed'
    },
    {
      title: 'Connection Rate',
      value: '32%',
      change: '+5%',
      changeType: 'increase' as const,
      icon: Users,
      description: 'Accepted connection requests'
    },
    {
      title: 'Response Rate',
      value: '24%',
      change: '+3%',
      changeType: 'increase' as const,
      icon: ThumbsUp,
      description: 'Positive responses received'
    }
  ];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <div className="p-3 bg-purple-100 rounded-lg mr-4">
            <BarChart3 className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
            <p className="text-gray-600">Track campaign performance and optimization insights</p>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, index) => (
          <AnalyticsCard key={index} {...metric} />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <CampaignChart />
        <ResponseTimeChart />
      </div>

      {/* Performance Insights */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">AI Performance Insights</h2>
        
        <div className="space-y-4">
          <div className="flex items-start p-4 bg-green-50 border border-green-200 rounded-lg">
            <TrendingUp className="w-5 h-5 text-green-600 mt-0.5 mr-3" />
            <div>
              <h3 className="font-medium text-green-900">Peak Engagement Times</h3>
              <p className="text-sm text-green-700 mt-1">
                Messages sent between 9-11 AM show 34% higher response rates. Consider scheduling your campaigns during these hours.
              </p>
            </div>
          </div>

          <div className="flex items-start p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <MessageSquare className="w-5 h-5 text-blue-600 mt-0.5 mr-3" />
            <div>
              <h3 className="font-medium text-blue-900">Message Optimization</h3>
              <p className="text-sm text-blue-700 mt-1">
                Messages mentioning recent LinkedIn activity have 28% better engagement. Our AI automatically includes these references.
              </p>
            </div>
          </div>

          <div className="flex items-start p-4 bg-orange-50 border border-orange-200 rounded-lg">
            <Users className="w-5 h-5 text-orange-600 mt-0.5 mr-3" />
            <div>
              <h3 className="font-medium text-orange-900">Prospect Quality</h3>
              <p className="text-sm text-orange-700 mt-1">
                Prospects with scores above 85 show 45% higher conversion rates. Focus your efforts on high-scoring prospects first.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;