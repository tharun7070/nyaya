import { useState } from 'react';
import Header from './components/Header';
import ChatPage from './pages/ChatPage';
import DocumentGenerator from './components/DocumentGenerator';
import LawSearch from './components/LawSearch';

export default function App() {
  const [language, setLanguage] = useState('en');
  const [activeTab, setActiveTab] = useState('chat');

  return (
    <div className="min-h-screen bg-[#0c0e15] text-white font-body">
      <Header
        language={language}
        onLanguageChange={setLanguage}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <main>
        {activeTab === 'chat' && <ChatPage language={language} />}
        {activeTab === 'documents' && <DocumentGenerator />}
        {activeTab === 'search' && <LawSearch />}
      </main>
    </div>
  );
}
