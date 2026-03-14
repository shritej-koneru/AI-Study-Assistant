// src/pages/TutorPage.js
// AI Chat Tutor — fully working with mock data, no backend needed
import React, { useState, useRef, useEffect } from 'react';
import { explainTopic, sendChatMessage }        from '../services/api';
import MarkdownRenderer                          from '../components/MarkdownRenderer';

const TOPICS = [
  'Hamming Code','Binary Trees','Booth Algorithm','Neural Networks',
  'Dijkstra Algorithm','Recursion','Big O Notation','Linked Lists',
  'SQL Joins','OSI Model','Hash Tables','Dynamic Programming',
];

const FOLLOWUPS = [
  'Give me an example',
  'Explain step by step',
  'Simplify this',
  'Test me on this',
  'What are key points?',
  'When would I use this?',
];

let msgCounter = 0;
const mkId = () => ++msgCounter;

export default function TutorPage() {
  const [msgs,     setMsgs]     = useState([]);
  const [text,     setText]     = useState('');
  const [loading,  setLoading]  = useState(false);
  const [err,      setErr]      = useState(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [msgs, loading]);

  async function send(override) {
    const q = (override ?? text).trim();
    if (!q || loading) return;
    setText('');
    setErr(null);

    const uid  = mkId();
    const uMsg = { id: uid, role: 'user', content: q };
    setMsgs(prev => [...prev, uMsg]);
    setLoading(true);

    try {
      let res;
      if (msgs.length === 0) {
        res = await explainTopic(q);
        if (res.success)
          setMsgs(prev => [...prev, { id: mkId(), role: 'assistant', content: res.data.explanation }]);
      } else {
        res = await sendChatMessage(msgs.map(m => ({ role: m.role, content: m.content })), q);
        if (res.success)
          setMsgs(prev => [...prev, { id: mkId(), role: 'assistant', content: res.data.answer }]);
      }
      if (!res.success) {
        setErr(res.error || 'Failed to get response');
        setMsgs(prev => prev.filter(m => m.id !== uid));
      }
    } catch {
      setErr('Connection error. Backend may not be running yet.');
      setMsgs(prev => prev.filter(m => m.id !== uid));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h2 className="page-title">🤖 AI Tutor</h2>
      <p className="page-sub">Ask any study question — explained step by step</p>

      {/* Quick topics */}
      {msgs.length === 0 && (
        <>
          <p className="label">⚡ Quick topics:</p>
          <div className="chips">
            {TOPICS.map(t => (
              <button key={t} className="chip" onClick={() => send(`Explain ${t}`)} disabled={loading}>
                {t}
              </button>
            ))}
          </div>
        </>
      )}

      {/* Chat history */}
      {msgs.length > 0 && (
        <div className="card" style={{ marginBottom: 18 }}>
          <div className="chat-box">
            {msgs.map(m => (
              <div key={m.id} className={`msg ${m.role}`}>
                <div className="avatar">{m.role === 'user' ? '👤' : '🤖'}</div>
                <div className="bubble">
                  {m.role === 'user'
                    ? m.content
                    : <MarkdownRenderer content={m.content} className="" />}
                </div>
              </div>
            ))}
            {loading && (
              <div className="msg assistant">
                <div className="avatar">🤖</div>
                <div className="bubble">
                  <div className="loading"><div className="spinner" />Nova is thinking...</div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        </div>
      )}

      {err && <div className="alert alert-error">⚠️ {err}</div>}

      {/* Input */}
      <div className="card">
        <div className="row">
          <input
            type="text"
            value={text}
            onChange={e => setText(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), send())}
            placeholder={msgs.length === 0 ? "e.g. Explain Hamming Code" : "Ask a follow-up..."}
            disabled={loading}
          />
          <button className="btn btn-primary" onClick={() => send()} disabled={loading || !text.trim()}>
            {loading ? '...' : 'Ask →'}
          </button>
        </div>

        {msgs.length > 0 && (
          <div style={{ display:'flex', flexWrap:'wrap', gap:8, alignItems:'center' }}>
            {FOLLOWUPS.map(f => (
              <button key={f} className="chip" onClick={() => send(f)} disabled={loading}>{f}</button>
            ))}
            <button
              className="btn btn-secondary"
              style={{ fontSize:12, padding:'6px 12px', marginLeft:'auto' }}
              onClick={() => { setMsgs([]); setErr(null); }}
            >🗑 New Chat</button>
          </div>
        )}
      </div>

      {msgs.length === 0 && (
        <div className="alert alert-info" style={{ marginTop:20 }}>
          💡 Click any topic chip above, or type your own question.
          After the first answer, use follow-up chips to go deeper!
        </div>
      )}
    </div>
  );
}
