import React from 'react';
import { TrendingUp } from 'lucide-react';

const CampaignChart: React.FC = () => {
  const data = [
    { week: 'Week 1', sent: 45, responses: 12 },
    { week: 'Week 2', sent: 67, responses: 18 },
    { week: 'Week 3', sent: 89, responses: 24 },
    { week: 'Week 4', sent: 123, responses: 31 }
  ];

  const maxValue = Math.max(...data.map(d => d.sent));

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Campaign Performance</h3>
        <TrendingUp className="w-5 h-5 text-gray-400" />
      </div>

      <div className="space-y-4">
        {data.map((item, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">{item.week}</span>
              <div className="flex gap-4">
                <span className="text-blue-600">Sent: {item.sent}</span>
                <span className="text-green-600">Responses: {item.responses}</span>
              </div>
            </div>
            
            <div className="relative">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full relative"
                  style={{ width: `${(item.sent / maxValue) * 100}%` }}
                >
                  <div 
                    className="bg-green-500 h-2 rounded-full absolute top-0 left-0"
                    style={{ width: `${(item.responses / item.sent) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Average Response Rate</span>
          <span className="font-semibold text-green-600">26.8%</span>
        </div>
      </div>
    </div>
  );
};

export default CampaignChart;