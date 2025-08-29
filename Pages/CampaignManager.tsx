import React, { useState } from 'react';
import { Zap, Play, Pause, MoreHorizontal, Users, MessageSquare, TrendingUp } from 'lucide-react';
import Button from '../components/Button';

const CampaignManager: React.FC = () => {
  const [campaigns] = useState([
    {
      id: '1',
      name: 'HR SaaS Outreach Q1 2024',
      status: 'active',
      created: '2024-01-15',
      prospects: 156,
      sent: 89,
      responses: 21,
      responseRate: 24,
      nextScheduled: '2024-02-01 10:00 AM',
      type: 'Connection + Follow-up'
    },
    {
      id: '2',
      name: 'CTO Partnership Outreach',
      status: 'paused',
      created: '2024-01-10',
      prospects: 78,
      sent: 45,
      responses: 12,
      responseRate: 27,
      nextScheduled: 'Paused',
      type: 'Partnership'
    },
    {
      id: '3',
      name: 'EdTech Hiring Campaign',
      status: 'completed',
      created: '2023-12-01',
      prospects: 234,
      sent: 234,
      responses: 58,
      responseRate: 25,
      nextScheduled: 'Completed',
      type: 'Hiring'
    },
    {
      id: '4',
      name: 'SaaS Demo Request Campaign',
      status: 'active',
      created: '2024-01-20',
      prospects: 92,
      sent: 34,
      responses: 8,
      responseRate: 24,
      nextScheduled: '2024-01-25 2:00 PM',
      type: 'Demo Request'
    }
  ]);

  const getStatusBadge = (status: string) => {
    const styles = {
      active: 'bg-green-100 text-green-700 border-green-200',
      paused: 'bg-yellow-100 text-yellow-700 border-yellow-200',
      completed: 'bg-blue-100 text-blue-700 border-blue-200',
      draft: 'bg-gray-100 text-gray-700 border-gray-200'
    };

    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${styles[status]} capitalize`}>
        {status}
      </span>
    );
  };

  const getResponseRateColor = (rate: number) => {
    if (rate >= 25) return 'text-green-600';
    if (rate >= 20) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg mr-4">
              <Zap className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Campaign Manager</h1>
              <p className="text-gray-600">Monitor and control your automated outreach campaigns</p>
            </div>
          </div>
          <Button className="flex items-center">
            <Zap className="w-4 h-4 mr-2" />
            New Campaign
          </Button>
        </div>
      </div>

      {/* Campaigns List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Active Campaigns</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-600">Campaign</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-600">Status</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-600">Progress</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-600">Performance</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-600">Next Action</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {campaigns.map((campaign) => (
                <tr key={campaign.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <h3 className="font-medium text-gray-900">{campaign.name}</h3>
                      <p className="text-sm text-gray-600">{campaign.type}</p>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4">
                    {getStatusBadge(campaign.status)}
                  </td>
                  
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center text-sm">
                        <Users className="w-4 h-4 text-gray-400 mr-1" />
                        {campaign.prospects} prospects
                      </div>
                      <div className="flex items-center text-sm">
                        <MessageSquare className="w-4 h-4 text-gray-400 mr-1" />
                        {campaign.sent} sent
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div 
                          className="bg-blue-600 h-1.5 rounded-full"
                          style={{ width: `${(campaign.sent / campaign.prospects) * 100}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center text-sm">
                        <TrendingUp className="w-4 h-4 text-gray-400 mr-1" />
                        <span className={`font-medium ${getResponseRateColor(campaign.responseRate)}`}>
                          {campaign.responseRate}%
                        </span>
                      </div>
                      <div className="text-xs text-gray-500">
                        {campaign.responses} responses
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-600">
                      {campaign.nextScheduled}
                    </div>
                  </td>
                  
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {campaign.status === 'active' ? (
                        <Button size="sm" variant="secondary">
                          <Pause className="w-4 h-4" />
                        </Button>
                      ) : campaign.status === 'paused' ? (
                        <Button size="sm">
                          <Play className="w-4 h-4" />
                        </Button>
                      ) : null}
                      
                      <Button size="sm" variant="secondary">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Campaign Insights */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">This Month</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Messages Sent</span>
              <span className="font-medium">1,247</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Responses</span>
              <span className="font-medium">312</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Response Rate</span>
              <span className="font-medium text-green-600">25.1%</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Best Performing</h3>
          <div className="space-y-2">
            <div className="text-sm">
              <div className="font-medium text-gray-900">CTO Partnership</div>
              <div className="text-gray-600">27% response rate</div>
            </div>
            <div className="text-sm">
              <div className="font-medium text-gray-900">EdTech Hiring</div>
              <div className="text-gray-600">25% response rate</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Optimization Tips</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <div>• Send messages between 9-11 AM for best results</div>
            <div>• Mention recent LinkedIn activity (+28% response)</div>
            <div>• Keep initial messages under 100 words</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignManager;