// src/pages/QuizPage.js
// Quiz generator + interactive player with scoring
import React, { useState } from 'react';
import { generateQuiz }     from '../services/api';

const TOPICS = [
  'Data Structures','Sorting Algorithms','Computer Networks',
  'Operating Systems','Database Systems','Digital Logic',
  'Computer Architecture','Machine Learning',
  'Object Oriented Programming','Web Development',
];

function scoreMsg(pct) {
  if (pct === 100) return { e:'🏆', m:'Perfect score! Outstanding!' };
  if (pct >= 80)   return { e:'⭐', m:'Great job! You know this topic well.' };
  if (pct >= 60)   return { e:'👍', m:'Good effort! Review the missed ones.' };
  if (pct >= 40)   return { e:'📚', m:'Keep studying — you\'re getting there!' };
  return                  { e:'💪', m:'This topic needs more practice. Review and retry!' };
}

export default function QuizPage() {
  const [topic,    setTopic]    = useState('');
  const [numQ,     setNumQ]     = useState(5);
  const [quiz,     setQuiz]     = useState(null);
  const [sel,      setSel]      = useState({});   // { id: option }
  const [revealed, setRevealed] = useState({});   // { id: true }
  const [saText,   setSaText]   = useState({});   // { id: typed }
  const [submitted,setSubmitted]= useState(false);
  const [score,    setScore]    = useState(0);
  const [loading,  setLoading]  = useState(false);
  const [err,      setErr]      = useState(null);

  async function generate() {
    if (!topic.trim()) return setErr('Please enter a topic first.');
    setLoading(true); setErr(null); setQuiz(null);
    setSel({}); setRevealed({}); setSaText({});
    setSubmitted(false); setScore(0);

    const res = await generateQuiz(topic.trim(), '', numQ);
    if (res.success && res.data.quiz?.length > 0) {
      setQuiz(res.data);
    } else {
      setErr(res.data?.error || res.error || 'Quiz generation failed. Try a more specific topic.');
    }
    setLoading(false);
  }

  function selectOpt(qId, opt) {
    if (revealed[qId] || submitted) return;
    setSel(p => ({ ...p, [qId]: opt }));
    setRevealed(p => ({ ...p, [qId]: true }));
  }

  function revealSA(qId) {
    setRevealed(p => ({ ...p, [qId]: true }));
  }

  function submit() {
    if (!quiz) return;
    const mc  = quiz.quiz.filter(q => q.type === 'multiple_choice');
    const ok  = mc.filter(q => sel[q.id] === q.correct).length;
    setScore(ok);
    setSubmitted(true);
    const all = {};
    quiz.quiz.forEach(q => { all[q.id] = true; });
    setRevealed(all);
  }

  function reset() {
    setSel({}); setRevealed({}); setSaText({});
    setSubmitted(false); setScore(0);
  }

  function optClass(q, opt) {
    if (!revealed[q.id]) return 'opt';
    if (opt === q.correct) return 'opt correct';
    if (opt === sel[q.id]) return 'opt wrong';
    return 'opt';
  }

  const mc  = quiz?.quiz?.filter(q => q.type === 'multiple_choice') || [];
  const pct = mc.length > 0 ? Math.round((score / mc.length) * 100) : 0;
  const sm  = scoreMsg(pct);

  return (
    <div>
      <h2 className="page-title">📝 Quiz Generator</h2>
      <p className="page-sub">Generate AI-powered practice questions on any topic</p>

      {/* Setup */}
      <div className="card">
        <p className="label">Topic to quiz yourself on:</p>
        <div className="row">
          <input type="text" value={topic}
            onChange={e => setTopic(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && generate()}
            placeholder="e.g. Binary Trees, Hamming Code, TCP/IP..."
            disabled={loading}
          />
          <select value={numQ} onChange={e => setNumQ(Number(e.target.value))}
            disabled={loading} style={{ flex:'none', width:130 }}>
            {[3,5,7,10].map(n => <option key={n} value={n}>{n} Questions</option>)}
          </select>
        </div>
        <p className="label">Or pick a topic:</p>
        <div className="chips" style={{ marginBottom:18 }}>
          {TOPICS.map(t => (
            <button key={t} className="chip" onClick={() => setTopic(t)} disabled={loading}>{t}</button>
          ))}
        </div>
        <button className="btn btn-primary" onClick={generate} disabled={loading || !topic.trim()}>
          {loading ? '⏳ Generating...' : '✨ Generate Quiz'}
        </button>
      </div>

      {err && <div className="alert alert-error" style={{ marginTop:16 }}>⚠️ {err}</div>}

      {loading && (
        <div className="card" style={{ marginTop:18 }}>
          <div className="loading"><div className="spinner" />Nova is crafting your quiz on "{topic}"...</div>
        </div>
      )}

      {/* Score */}
      {submitted && (
        <div className="score-box" style={{ marginTop:20 }}>
          <div style={{ fontSize:40, marginBottom:8 }}>{sm.e}</div>
          <div className="score-num">{pct}%</div>
          <div className="score-lbl">{score} / {mc.length} multiple choice correct</div>
          <div className="score-msg">{sm.m}</div>
          <div style={{ display:'flex', gap:10, justifyContent:'center', marginTop:18 }}>
            <button className="btn btn-secondary" onClick={reset}>🔄 Retry Same Quiz</button>
            <button className="btn btn-primary"   onClick={generate}>✨ New Quiz</button>
          </div>
        </div>
      )}

      {/* Questions */}
      {quiz?.quiz?.length > 0 && (
        <div style={{ marginTop:24 }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:18 }}>
            <div>
              <p className="label">Quiz: {quiz.topic}</p>
              <p style={{ fontSize:12, color:'var(--text3)' }}>
                {quiz.totalQuestions} questions · {mc.length} MC · {quiz.quiz.length - mc.length} short answer
              </p>
            </div>
            {!submitted && (
              <button className="btn btn-success" onClick={submit}>Submit Quiz ✓</button>
            )}
          </div>

          {quiz.quiz.map((q, i) => (
            <div key={q.id} className="q-card">
              <div className="q-header">
                <div className="q-num">{i + 1}</div>
                <span className={`q-badge ${q.type === 'multiple_choice' ? 'mc' : 'sa'}`}>
                  {q.type === 'multiple_choice' ? 'Multiple Choice' : 'Short Answer'}
                </span>
              </div>
              <p className="q-text">{q.question}</p>

              {/* Multiple choice */}
              {q.type === 'multiple_choice' && (
                <div className="options">
                  {q.options?.map(opt => (
                    <button key={opt} className={optClass(q, opt)}
                      onClick={() => selectOpt(q.id, opt)}
                      disabled={!!revealed[q.id] || submitted}>
                      {opt}
                      {revealed[q.id] && opt === q.correct && <span style={{ marginLeft:8, fontWeight:700 }}>✓</span>}
                      {revealed[q.id] && opt === sel[q.id] && opt !== q.correct && <span style={{ marginLeft:8 }}>✗</span>}
                    </button>
                  ))}
                  {revealed[q.id] && q.explanation && (
                    <div className="expl">💡 <strong>Explanation:</strong> {q.explanation}</div>
                  )}
                </div>
              )}

              {/* Short answer */}
              {q.type === 'short_answer' && (
                <div className="sa-wrap">
                  <input type="text" placeholder="Type your answer..."
                    value={saText[q.id] || ''}
                    onChange={e => setSaText(p => ({ ...p, [q.id]: e.target.value }))}
                    disabled={!!revealed[q.id]}
                  />
                  {!revealed[q.id] && (
                    <button className="btn btn-secondary" style={{ width:'fit-content' }}
                      onClick={() => revealSA(q.id)}>👁 Show Answer</button>
                  )}
                  {revealed[q.id] && (
                    <div className="expl">
                      ✅ <strong>Answer:</strong> {q.answer}
                      {q.explanation && <><br/><br/>💡 <strong>Note:</strong> {q.explanation}</>}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}

          {!submitted && (
            <div style={{ textAlign:'center', marginTop:8, marginBottom:24 }}>
              <button className="btn btn-success" onClick={submit}>Submit & See Score ✓</button>
            </div>
          )}
        </div>
      )}

      {!quiz && !loading && (
        <div className="alert alert-info" style={{ marginTop:20 }}>
          💡 <strong>Tip:</strong> Upload your lecture PDF first, then come back
          here and quiz yourself on the same topic for targeted exam practice!
        </div>
      )}
    </div>
  );
}
