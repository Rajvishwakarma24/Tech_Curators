import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import CampaignSetup from './pages/CampaignSetup';
import ProspectAnalyzer from './pages/ProspectAnalyzer';
import MessageComposer from './pages/MessageComposer';
import CampaignManager from './pages/CampaignManager';
import Analytics from './pages/Analytics';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex">
        <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
        
        <div className="flex-1 flex flex-col overflow-hidden">
          <main className="flex-1 overflow-x-hidden overflow-y-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/campaigns/new" element={<CampaignSetup />} />
              <Route path="/prospects" element={<ProspectAnalyzer />} />
              <Route path="/messages" element={<MessageComposer />} />
              <Route path="/campaigns" element={<CampaignManager />} />
              <Route path="/analytics" element={<Analytics />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;