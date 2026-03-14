// src/App.js
import React, { useState } from 'react';
import MockBanner from './components/MockBanner';
import TutorPage  from './pages/TutorPage';
import VoicePage  from './pages/VoicePage';
import PDFPage    from './pages/PDFPage';
import QuizPage   from './pages/QuizPage';
import './App.css';

const TABS = [
  { id:'tutor', label:'🤖 AI Tutor',   desc:'Ask anything'       },
  { id:'voice', label:'🎤 Voice',      desc:'Speak your question' },
  { id:'pdf',   label:'📄 PDF Notes',  desc:'Upload & analyze'    },
  { id:'quiz',  label:'📝 Quiz Me',    desc:'Test yourself'       },
];

export default function App() {
  const [tab, setTab] = useState('tutor');

  return (
    <div className="app">
      {/* Mock mode banner */}
      <MockBanner />

      {/* Header */}
      <header className="app-header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">🎓</span>
            <div>
              <h1>Study Copilot</h1>
              <p>Powered by Amazon Nova AI</p>
            </div>
          </div>
          <div className="header-badge">⚡ Nova Hackathon 2025</div>
        </div>
      </header>

      {/* Tab nav */}
      <nav className="tab-nav">
        {TABS.map(t => (
          <button
            key={t.id}
            className={`tab-btn ${tab === t.id ? 'active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            <span className="tab-label">{t.label}</span>
            <span className="tab-desc">{t.desc}</span>
          </button>
        ))}
      </nav>

      {/* Pages */}
      <main className="app-main">
        {tab === 'tutor' && <TutorPage />}
        {tab === 'voice' && <VoicePage />}
        {tab === 'pdf'   && <PDFPage  />}
        {tab === 'quiz'  && <QuizPage />}
      </main>

      <footer className="app-footer">
        Built with ❤️ · Amazon Nova · AWS Bedrock · React
      </footer>
    </div>
  );
}
