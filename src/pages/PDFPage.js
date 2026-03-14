// src/pages/PDFPage.js
// PDF Upload, Summarize and Q&A
import React, { useState, useRef } from 'react';
import { uploadPDF, summarizePDF, askAboutPDF } from '../services/api';
import MarkdownRenderer from '../components/MarkdownRenderer';

const SUGGESTED = [
  'What are the key topics?',
  'Explain the main concept',
  'What definitions should I memorize?',
  'What might appear in an exam?',
  'Summarize in 5 bullet points',
  'What are the important formulas?',
];

export default function PDFPage() {
  const [pdf,      setPdf]      = useState(null); // {fileId, filename, pages, wordCount}
  const [summary,  setSummary]  = useState('');
  const [answer,   setAnswer]   = useState('');
  const [question, setQuestion] = useState('');
  const [loading,  setLoading]  = useState('');   // 'uploading'|'summarizing'|'asking'|''
  const [err,      setErr]      = useState(null);
  const [over,     setOver]     = useState(false);
  const fileRef = useRef(null);

  async function handleFile(file) {
    if (!file || file.type !== 'application/pdf')
      return setErr('Please upload a PDF file only.');
    if (file.size > 20 * 1024 * 1024)
      return setErr('File too large — max 20MB.');

    setErr(null); setSummary(''); setAnswer(''); setLoading('uploading');
    const res = await uploadPDF(file);
    if (res.success) {
      setPdf({ fileId: res.data.fileId, filename: res.data.filename,
               pages: res.data.pages,   wordCount: res.data.wordCount });
    } else setErr(`Upload failed: ${res.error}`);
    setLoading('');
  }

  async function handleSummarize() {
    if (!pdf || loading) return;
    setLoading('summarizing'); setErr(null); setSummary('');
    const res = await summarizePDF(pdf.fileId, pdf.filename);
    if (res.success) setSummary(res.data.summary);
    else setErr(`Summarize failed: ${res.error}`);
    setLoading('');
  }

  async function handleAsk() {
    if (!pdf || !question.trim() || loading) return;
    setLoading('asking'); setErr(null); setAnswer('');
    const res = await askAboutPDF(pdf.fileId, question.trim());
    if (res.success) setAnswer(res.data.answer);
    else setErr(`Question failed: ${res.error}`);
    setLoading('');
  }

  function removePDF() {
    setPdf(null); setSummary(''); setAnswer('');
    setQuestion(''); setErr(null);
    if (fileRef.current) fileRef.current.value = '';
  }

  return (
    <div>
      <h2 className="page-title">📄 PDF Study Assistant</h2>
      <p className="page-sub">Upload lecture notes — summarize, ask questions, prep for exams</p>

      {/* Upload zone */}
      {!pdf && (
        <div
          className={`upload-zone ${over ? 'over' : ''}`}
          onClick={() => fileRef.current?.click()}
          onDrop={e => { e.preventDefault(); setOver(false); handleFile(e.dataTransfer.files[0]); }}
          onDragOver={e => { e.preventDefault(); setOver(true); }}
          onDragLeave={() => setOver(false)}
        >
          <span className="upload-icon">{loading === 'uploading' ? '⏳' : '📤'}</span>
          <h3>{loading === 'uploading' ? 'Processing...' : 'Drop your PDF here, or click to browse'}</h3>
          <p>Lecture notes · textbook chapters · study guides · up to 20MB</p>
          <input ref={fileRef} type="file" accept="application/pdf" style={{ display:'none' }}
            onChange={e => e.target.files[0] && handleFile(e.target.files[0])} />
        </div>
      )}

      {/* PDF info bar */}
      {pdf && (
        <>
          <div className="pdf-bar">
            <div className="pdf-bar-left">
              <span className="pdf-badge">PDF</span>
              <div>
                <p className="pdf-name">{pdf.filename}</p>
                <p className="pdf-meta">{pdf.pages} pages · ~{pdf.wordCount?.toLocaleString()} words</p>
              </div>
            </div>
            <button className="btn btn-secondary" style={{ fontSize:12 }} onClick={removePDF}>✕ Remove</button>
          </div>

          <div className="card">
            {/* Summarize */}
            <button className="btn btn-primary" onClick={handleSummarize} disabled={!!loading} style={{ marginBottom:20 }}>
              {loading === 'summarizing' ? '⏳ Summarizing...' : '📋 Summarize My Notes'}
            </button>
            <div className="divider" />

            {/* Ask */}
            <p className="label" style={{ marginTop:16 }}>Ask a question about your notes:</p>
            <div className="row">
              <input type="text" value={question}
                onChange={e => setQuestion(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAsk()}
                placeholder="e.g. What is the main concept covered?"
                disabled={!!loading}
              />
              <button className="btn btn-primary" onClick={handleAsk}
                disabled={!!loading || !question.trim()}>
                {loading === 'asking' ? '⏳' : 'Ask →'}
              </button>
            </div>
            <div className="chips">
              {SUGGESTED.map(q => (
                <button key={q} className="chip" onClick={() => setQuestion(q)} disabled={!!loading}>{q}</button>
              ))}
            </div>
          </div>
        </>
      )}

      {err && <div className="alert alert-error" style={{ marginTop:16 }}>⚠️ {err}</div>}

      {loading === 'summarizing' && (
        <div className="card" style={{ marginTop:18 }}>
          <div className="loading"><div className="spinner" />Nova is reading and summarizing your notes...</div>
        </div>
      )}
      {loading === 'asking' && (
        <div className="card" style={{ marginTop:18 }}>
          <div className="loading"><div className="spinner" />Nova is searching your notes...</div>
        </div>
      )}

      {summary && !loading && (
        <div className="card" style={{ marginTop:18 }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
            <h3 style={{ color:'var(--cyan)', fontSize:15, fontWeight:700 }}>📋 Summary</h3>
            <button className="btn btn-secondary" style={{ fontSize:12 }} onClick={() => setSummary('')}>✕</button>
          </div>
          <MarkdownRenderer content={summary} />
        </div>
      )}

      {answer && !loading && (
        <div className="card" style={{ marginTop:18 }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
            <h3 style={{ color:'var(--violet)', fontSize:15, fontWeight:700 }}>💬 Answer</h3>
            <button className="btn btn-secondary" style={{ fontSize:12 }} onClick={() => setAnswer('')}>✕</button>
          </div>
          <p style={{ fontSize:12, color:'var(--text3)', marginBottom:10 }}>Re: "{question}"</p>
          <MarkdownRenderer content={answer} />
        </div>
      )}

      {!pdf && (
        <div className="alert alert-info" style={{ marginTop:20 }}>
          💡 <strong>Tip:</strong> After uploading, summarize the whole document
          or ask specific questions. Then go to Quiz Me to test yourself on it!
        </div>
      )}
    </div>
  );
}
