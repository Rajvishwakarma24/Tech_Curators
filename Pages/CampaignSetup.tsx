import React, { useState } from 'react';
import { Target, ArrowRight, Sparkles } from 'lucide-react';
import Button from '../components/Button';
import FormField from '../components/FormField';
import SelectField from '../components/SelectField';

const CampaignSetup: React.FC = () => {
  const [formData, setFormData] = useState({
    productService: '',
    targetIndustry: '',
    jobRoles: '',
    companySize: '',
    location: '',
    outreachGoal: '',
    brandVoice: '',
    triggers: ''
  });

  const [step, setStep] = useState(1);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const industryOptions = [
    'SaaS', 'EdTech', 'FinTech', 'HealthTech', 'E-commerce', 'Consulting', 
    'Manufacturing', 'Real Estate', 'Marketing', 'Other'
  ];

  const companySizeOptions = [
    'Startup (1-10)', 'Small (11-50)', 'Medium (51-200)', 
    'Large (201-1000)', 'Enterprise (1000+)'
  ];

  const outreachGoalOptions = [
    'Book a demo', 'Schedule a call', 'Hiring', 'Partnership', 
    'Networking', 'Product feedback', 'Other'
  ];

  const brandVoiceOptions = [
    'Professional', 'Friendly', 'Enthusiastic', 'Casual', 'Authoritative'
  ];

  const locationOptions = [
    'Global', 'United States', 'India', 'United Kingdom', 'Canada', 
    'Australia', 'Germany', 'Singapore', 'Other'
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const handleSubmit = async () => {
    setIsAnalyzing(true);
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsAnalyzing(false);
    // Navigate to results or show success
  };

  const isStepComplete = (stepNumber: number) => {
    switch (stepNumber) {
      case 1:
        return formData.productService && formData.targetIndustry && formData.jobRoles;
      case 2:
        return formData.companySize && formData.location && formData.outreachGoal;
      case 3:
        return formData.brandVoice;
      default:
        return false;
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <div className="p-3 bg-blue-100 rounded-lg mr-4">
            <Target className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Create New Campaign</h1>
            <p className="text-gray-600">Set up your LinkedIn outreach parameters for AI-powered prospecting</p>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center space-x-4">
          {[1, 2, 3].map((stepNum) => (
            <div key={stepNum} className="flex items-center">
              <div className={`
                w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                ${step >= stepNum 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-200 text-gray-600'
                }
                ${step === stepNum ? 'ring-4 ring-blue-100' : ''}
              `}>
                {stepNum}
              </div>
              {stepNum < 3 && (
                <div className={`w-16 h-0.5 mx-2 ${step > stepNum ? 'bg-blue-600' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Form Content */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Campaign Basics</h2>
            
            <FormField
              label="Product/Service Description"
              placeholder="Describe what you're offering (e.g., AI-powered HR analytics platform)"
              value={formData.productService}
              onChange={(value) => handleInputChange('productService', value)}
              required
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <SelectField
                label="Target Industry"
                placeholder="Select industry"
                options={industryOptions}
                value={formData.targetIndustry}
                onChange={(value) => handleInputChange('targetIndustry', value)}
                required
              />

              <FormField
                label="Ideal Job Roles"
                placeholder="CTO, Head of HR, Growth Manager (comma separated)"
                value={formData.jobRoles}
                onChange={(value) => handleInputChange('jobRoles', value)}
                required
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Targeting Criteria</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <SelectField
                label="Company Size"
                placeholder="Select company size"
                options={companySizeOptions}
                value={formData.companySize}
                onChange={(value) => handleInputChange('companySize', value)}
                required
              />

              <SelectField
                label="Location/Region"
                placeholder="Select target location"
                options={locationOptions}
                value={formData.location}
                onChange={(value) => handleInputChange('location', value)}
                required
              />
            </div>

            <SelectField
              label="Outreach Goal"
              placeholder="What's your primary objective?"
              options={outreachGoalOptions}
              value={formData.outreachGoal}
              onChange={(value) => handleInputChange('outreachGoal', value)}
              required
            />

            <FormField
              label="Optional Triggers"
              placeholder="Job change, hiring post, new funding, company growth (comma separated)"
              value={formData.triggers}
              onChange={(value) => handleInputChange('triggers', value)}
            />
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Brand Voice & Personalization</h2>
            
            <SelectField
              label="Brand Voice"
              placeholder="Select your communication style"
              options={brandVoiceOptions}
              value={formData.brandVoice}
              onChange={(value) => handleInputChange('brandVoice', value)}
              required
            />

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start">
                <Sparkles className="w-5 h-5 text-blue-600 mt-0.5 mr-3" />
                <div>
                  <h3 className="font-medium text-blue-900">AI Enhancement Preview</h3>
                  <p className="text-sm text-blue-700 mt-1">
                    Our AI will analyze prospect profiles and craft personalized messages based on their recent activity, mutual connections, and shared interests.
                  </p>
                </div>
              </div>
            </div>

            {/* Campaign Summary */}
            <div className="bg-gray-50 rounded-lg p-6 space-y-3">
              <h3 className="font-semibold text-gray-900">Campaign Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Product:</span> 
                  <span className="ml-2 font-medium">{formData.productService || 'Not specified'}</span>
                </div>
                <div>
                  <span className="text-gray-600">Industry:</span>
                  <span className="ml-2 font-medium">{formData.targetIndustry || 'Not specified'}</span>
                </div>
                <div>
                  <span className="text-gray-600">Roles:</span>
                  <span className="ml-2 font-medium">{formData.jobRoles || 'Not specified'}</span>
                </div>
                <div>
                  <span className="text-gray-600">Goal:</span>
                  <span className="ml-2 font-medium">{formData.outreachGoal || 'Not specified'}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
          <div>
            {step > 1 && (
              <Button
                variant="secondary"
                onClick={() => setStep(step - 1)}
              >
                Previous
              </Button>
            )}
          </div>
          
          <div>
            {step < 3 ? (
              <Button
                onClick={handleNext}
                disabled={!isStepComplete(step)}
                className="flex items-center"
              >
                Next Step
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={!isStepComplete(step) || isAnalyzing}
                className="flex items-center"
              >
                {isAnalyzing ? (
                  <>
                    <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2" />
                    Analyzing Prospects...
                  </>
                ) : (
                  <>
                    Launch Campaign
                    <Target className="ml-2 w-4 h-4" />
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignSetup;