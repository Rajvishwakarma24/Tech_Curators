import React, { useState } from 'react';
import { MessageSquare, Sparkles, Send, Copy, RefreshCw, Zap } from 'lucide-react';
import Button from '../components/Button';
import FormField from '../components/FormField';
import SelectField from '../components/SelectField';

const MessageComposer: React.FC = () => {
  const [selectedProspect, setSelectedProspect] = useState('anjali-mehta');
  const [messageType, setMessageType] = useState('connection');
  const [tone, setTone] = useState('friendly');
  const [generatedMessage, setGeneratedMessage] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const prospects = [
    'Anjali Mehta - HR Manager at HirePulse',
    'David Chen - CTO at TechFlow Inc',
    'Sarah Rodriguez - Growth Lead at ScaleUp'
  ];

  const messageTypes = [
    'Connection Request',
    'Follow-up Message',
    'Demo Request',
    'Partnership Proposal',
    'Hiring Outreach'
  ];

  const tones = [
    'Professional',
    'Friendly',
    'Enthusiastic',
    'Casual',
    'Direct'
  ];

  const sampleMessages = {
    'connection': "Hi Anjali, I noticed your excellent insights on hybrid hiring challenges. I work with HR leaders at growing companies to streamline their onboarding process with AI-powered tools. Your perspective on talent acquisition would be valuable - would love to connect and potentially share some insights that might interest you!",
    'follow-up': "Hi Anjali, thanks for connecting! I saw your recent post about the challenges of remote onboarding - it really resonated with me. We've helped similar companies reduce onboarding time by 40% while improving new hire satisfaction. Would you be open to a brief 15-minute call to discuss your current process?",
    'demo': "Hi Anjali, I hope you're doing well! Based on our previous conversation about onboarding challenges, I'd love to show you how our AI platform has helped companies like yours. Would you be available for a quick 20-minute demo this week? I can show you exactly how we've helped reduce time-to-productivity for new hires."
  };

  const generateMessage = async () => {
    setIsGenerating(true);
    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const messageKey = messageType.toLowerCase().includes('connection') ? 'connection' :
                      messageType.toLowerCase().includes('follow') ? 'follow-up' : 'demo';
    
    setGeneratedMessage(sampleMessages[messageKey] || sampleMessages.connection);
    setIsGenerating(false);
  };

  const copyMessage = () => {
    navigator.clipboard.writeText(generatedMessage);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <div className="p-3 bg-orange-100 rounded-lg mr-4">
            <MessageSquare className="w-6 h-6 text-orange-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Message Composer</h1>
            <p className="text-gray-600">Generate personalized outreach messages with AI</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Message Parameters</h2>
          
          <div className="space-y-6">
            <SelectField
              label="Select Prospect"
              options={prospects}
              value={selectedProspect}
              onChange={setSelectedProspect}
            />

            <SelectField
              label="Message Type"
              options={messageTypes}
              value={messageType}
              onChange={setMessageType}
            />

            <SelectField
              label="Tone & Voice"
              options={tones}
              value={tone}
              onChange={setTone}
            />

            <FormField
              label="Additional Context (Optional)"
              placeholder="Any specific points to mention or context about your offering..."
              value=""
              onChange={() => {}}
              type="textarea"
              rows={3}
            />

            <Button
              onClick={generateMessage}
              disabled={isGenerating}
              className="w-full flex items-center justify-center"
            >
              {isGenerating ? (
                <>
                  <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generate Message
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Generated Message */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Generated Message</h2>
            {generatedMessage && (
              <div className="flex items-center gap-2">
                <Button size="sm" variant="secondary" onClick={generateMessage}>
                  <RefreshCw className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="secondary" onClick={copyMessage}>
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            )}
          </div>

          {generatedMessage ? (
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4 border-l-4 border-blue-500">
                <div className="flex items-center mb-2">
                  <Zap className="w-4 h-4 text-blue-600 mr-2" />
                  <span className="text-sm font-medium text-blue-900">AI-Generated Message</span>
                </div>
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {generatedMessage}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-green-50 rounded-lg p-3">
                  <div className="text-green-700 font-medium">Personalization Score</div>
                  <div className="text-2xl font-bold text-green-600">94%</div>
                </div>
                <div className="bg-blue-50 rounded-lg p-3">
                  <div className="text-blue-700 font-medium">Response Probability</div>
                  <div className="text-2xl font-bold text-blue-600">68%</div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button className="flex-1 flex items-center justify-center">
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
                <Button variant="secondary" className="flex items-center">
                  Save Template
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <MessageSquare className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Ready to Generate</h3>
              <p className="text-gray-500 max-w-sm">
                Select your prospect and message parameters, then click generate to create a personalized message.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Message Templates */}
      <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Message Templates</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {['Connection Request', 'Demo Follow-up', 'Partnership Pitch'].map((template, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 cursor-pointer transition-colors">
              <h3 className="font-medium text-gray-900 mb-2">{template}</h3>
              <p className="text-sm text-gray-600">Click to use this template as a starting point</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MessageComposer;