// src/components/MarkdownRenderer.js
// Renders AI markdown responses as styled HTML
import React from 'react';

function mdToHTML(text) {
  if (!text) return '';
  return text
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/```[\w]*\n?([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
    .replace(/`([^`\n]+)`/g,   '<code>$1</code>')
    .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*\n]+)\*/g, '<em>$1</em>')
    .replace(/^### (.+)$/gm,   '<h3>$1</h3>')
    .replace(/^## (.+)$/gm,    '<h2>$1</h2>')
    .replace(/^# (.+)$/gm,     '<h1>$1</h1>')
    .replace(/^[\-\*•] (.+)$/gm,'<li>$1</li>')
    .replace(/^\d+\. (.+)$/gm, '<li>$1</li>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g,   '<br/>');
}

export default function MarkdownRenderer({ content, className = '' }) {
  if (!content) return null;
  return (
    <div
      className={`response-box ${className}`}
      dangerouslySetInnerHTML={{ __html: `<p>${mdToHTML(content)}</p>` }}
    />
  );
}
