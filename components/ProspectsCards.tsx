import React, { useState } from "react";
import {
  Star,
  MapPin,
  Building,
  Briefcase,
  MessageSquare,
  Eye,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button"; // ✅ adjust this if using custom Button

interface Prospect {
  id: string;
  name: string;
  title: string;
  company: string;
  location: string;
  score: number;
  avatar: string;
  insights: string[];
  recentActivity: string;
  connectionLevel: string;
  messagePreview: string;
}

interface ProspectCardProps {
  prospect: Prospect;
}

const ProspectCard: React.FC<ProspectCardProps> = ({ prospect }) => {
  const [showMessage, setShowMessage] = useState(false);

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600 bg-green-100";
    if (score >= 70) return "text-orange-600 bg-orange-100";
    return "text-red-600 bg-red-100";
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center">
            <img
              src={prospect.avatar}
              alt={prospect.name}
              className="w-12 h-12 rounded-full object-cover mr-4"
            />
            <div>
              <h3 className="font-semibold text-gray-900">{prospect.name}</h3>
              <p className="text-sm text-gray-600">
                {prospect.connectionLevel} connection
              </p>
            </div>
          </div>

          <div
            className={`px-2 py-1 rounded-full text-xs font-medium flex items-center ${getScoreColor(
              prospect.score
            )}`}
          >
            <Star className="w-3 h-3 mr-1" />
            {prospect.score}
          </div>
        </div>

        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex items-center">
            <Briefcase className="w-4 h-4 mr-2 text-gray-400" />
            {prospect.title}
          </div>
          <div className="flex items-center">
            <Building className="w-4 h-4 mr-2 text-gray-400" />
            {prospect.company}
          </div>
          <div className="flex items-center">
            <MapPin className="w-4 h-4 mr-2 text-gray-400" />
            {prospect.location}
          </div>
        </div>
      </div>

      {/* Insights */}
      <div className="px-6 pb-4">
        <h4 className="text-sm font-medium text-gray-900 mb-2">AI Insights</h4>
        <div className="space-y-1">
          {prospect.insights.slice(0, 2).map((insight, index) => (
            <div key={index} className="flex items-start">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 mr-2 flex-shrink-0" />
               <p className="text-sm text-gray-600">{insight}</p>
            </div>
           ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="px-6 pb-4">
        <div className="bg-gray-50 rounded-lg p-3">
          <p className="text-xs text-gray-500 mb-1">Recent Activity</p>
          <p className="text-sm text-gray-700">{prospect.recentActivity}</p>
        </div>
      </div>

      {/* Actions */}
      <div className="px-6 pb-6">
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="secondary"
            onClick={() => setShowMessage(!showMessage)}
            className="flex items-center flex-1"
          >
            <Eye className="w-4 h-4 mr-1" />
            Preview
          </Button>
          <Button size="sm" className="flex items-center flex-1">
            <Send className="w-4 h-4 mr-1" />
            Connect
          </Button>
        </div>

        {/* Message Preview */}
        {showMessage && (
          <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center mb-2">
              <MessageSquare className="w-4 h-4 text-blue-600 mr-2" />
              <span className="text-sm font-medium text-blue-900">
                Generated Message
              </span>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">
              {prospect.messagePreview}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProspectCard;
