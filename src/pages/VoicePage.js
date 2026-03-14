// src/pages/VoicePage.js
// Voice AI Tutor — mic input + spoken answers
import React, { useState }         from 'react';
import { useVoice }                 from '../hooks/useVoice';
import { processVoiceQuestion }     from '../services/api';
import MarkdownRenderer             from '../components/MarkdownRenderer';

const SAMPLES = [
  'Explain what is recursion',
  'What is a binary tree?',
  'How does Hamming code work?',
  'Explain neural networks simply',
  'What is Big O notation?',
  'How does Dijkstra algorithm work?',
];

export default function VoicePage() {
  const [answer,    setAnswer]    = useState('');
  const [busy,      setBusy]      = useState(false);
  const [apiErr,    setApiErr]    = useState(null);
  const [history,   setHistory]   = useState([]);

  const {
    isListening, isSpeaking, transcript, error: voiceErr,
    isSupported, startListening, stopListening,
    speak, stopSpeaking, setTranscript, setError: setVoiceErr
  } = useVoice();

  async function process(q) {
    if (!q.trim()) return;
    setBusy(true); setApiErr(null); setAnswer('');
    const res = await processVoiceQuestion(q.trim());
    if (res.success) {
      setAnswer(res.data.answer);
      setHistory(prev => [{ id: Date.now(), question: q.trim(), answer: res.data.answer }, ...prev.slice(0, 4)]);
      speak(res.data.textForSpeech || res.data.answer);
    } else {
      setApiErr(res.error || 'Failed to get answer');
    }
    setBusy(false);
  }

  function handleMic() {
    if (isListening) {
      stopListening();
      if (transcript.trim()) process(transcript);
    } else {
      setAnswer(''); setApiErr(null);
      startListening();
    }
  }

  if (!isSupported) return (
    <div>
      <h2 className="page-title">🎤 Voice Tutor</h2>
      <div className="alert alert-error">
        ⚠️ <strong>Voice requires Chrome.</strong> Please open this app in Google Chrome.
        Use the AI Tutor tab to type questions instead.
      </div>
    </div>
  );

  return (
    <div>
      <h2 className="page-title">🎤 Voice Tutor</h2>
      <p className="page-sub">Tap the mic · speak your question · hear the answer read aloud</p>

      <div className="card">
        <div className="voice-center">
          {/* Mic button */}
          <button
            className={`mic-btn ${isListening ? 'listening' : ''}`}
            onClick={handleMic}
            disabled={busy}
            title={isListening ? 'Tap to stop & get answer' : 'Tap to speak'}
          >
            {isListening ? '⏹' : '🎤'}
          </button>

          {/* Status */}
          <p className={`status-text ${isListening ? 'rec' : ''}`}>
            {isListening ? '🔴 Listening... tap to stop'
             : busy      ? '⏳ Getting answer from Nova...'
             : isSpeaking ? '🔊 Speaking...'
             : '👆 Tap mic and ask your question'}
          </p>

          {/* Transcript box */}
          <div className={`transcript-box ${isListening ? 'active' : ''}`}>
            {transcript
              ? `"${transcript}"`
              : isListening ? 'Listening... speak now'
              : 'Your question will appear here'}
          </div>

          {/* Action buttons after capture */}
          {transcript && !isListening && !busy && (
            <div style={{ display:'flex', gap:10, flexWrap:'wrap', justifyContent:'center' }}>
              <button className="btn btn-primary" onClick={() => process(transcript)}>✨ Get Answer</button>
              {isSpeaking && <button className="btn btn-secondary" onClick={stopSpeaking}>🔇 Stop</button>}
              <button className="btn btn-secondary" onClick={() => { setTranscript(''); setAnswer(''); }}>🗑 Clear</button>
            </div>
          )}
          {isSpeaking && !isListening && (
            <button className="btn btn-secondary" style={{ fontSize:12 }} onClick={stopSpeaking}>🔇 Stop Speaking</button>
          )}
        </div>
      </div>

      {voiceErr && <div className="alert alert-error">⚠️ {voiceErr}</div>}
      {apiErr   && <div className="alert alert-error">⚠️ {apiErr}</div>}

      {busy && (
        <div className="card">
          <div className="loading"><div className="spinner" />Nova is generating your answer...</div>
        </div>
      )}

      {answer && !busy && (
        <div className="card" style={{ marginTop:18 }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
            <h3 style={{ color:'var(--cyan)', fontSize:15, fontWeight:700 }}>🤖 Nova's Answer</h3>
            <div style={{ display:'flex', gap:8 }}>
              {!isSpeaking
                ? <button className="btn btn-secondary" style={{ fontSize:12 }} onClick={() => speak(answer)}>🔊 Read Again</button>
                : <button className="btn btn-secondary" style={{ fontSize:12 }} onClick={stopSpeaking}>🔇 Stop</button>}
            </div>
          </div>
          <MarkdownRenderer content={answer} />
        </div>
      )}

      {/* Sample questions */}
      <div className="card" style={{ marginTop:20 }}>
        <p className="label">💡 Try saying:</p>
        <div className="chips">
          {SAMPLES.map(s => (
            <button key={s} className="chip" onClick={() => { setTranscript(s); process(s); }} disabled={isListening || busy}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* History */}
      {history.length > 0 && (
        <div className="card" style={{ marginTop:20 }}>
          <p className="label">📜 Recent Questions</p>
          {history.map(h => (
            <div key={h.id} style={{ borderBottom:'1px solid var(--border)', paddingBottom:12, marginBottom:12 }}>
              <p style={{ fontSize:13, color:'var(--cyan)', marginBottom:4 }}>❓ {h.question}</p>
              <p style={{ fontSize:13, color:'var(--text3)', lineHeight:1.5 }}>
                {h.answer.substring(0, 150)}{h.answer.length > 150 ? '...' : ''}
              </p>
              <button className="chip" style={{ marginTop:7 }} onClick={() => speak(h.answer)}>🔊 Replay</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
