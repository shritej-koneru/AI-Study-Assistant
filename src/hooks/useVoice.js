// src/hooks/useVoice.js
// Browser Web Speech API — no backend needed, works in Chrome for free
import { useState, useRef, useCallback, useEffect } from 'react';

export function useVoice() {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking,  setIsSpeaking]  = useState(false);
  const [transcript,  setTranscript]  = useState('');
  const [error,       setError]       = useState(null);

  const recognitionRef = useRef(null);
  const synthRef       = useRef(window.speechSynthesis);
  const voicesRef      = useRef([]);

  const isSupported = !!(window.SpeechRecognition || window.webkitSpeechRecognition);

  useEffect(() => {
    const loadVoices = () => { voicesRef.current = synthRef.current.getVoices(); };
    loadVoices();
    if (synthRef.current.onvoiceschanged !== undefined) {
      synthRef.current.onvoiceschanged = loadVoices;
    }
  }, []);

  const startListening = useCallback(() => {
    if (!isSupported) {
      setError('Voice input requires Chrome. Please open this app in Chrome.');
      return;
    }
    setError(null);
    setTranscript('');
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const r  = new SR();
    r.continuous = false; r.interimResults = true; r.lang = 'en-US';
    r.onstart  = () => { setIsListening(true); setTranscript(''); };
    r.onresult = (e) => setTranscript(e.results[e.resultIndex][0].transcript);
    r.onend    = () => setIsListening(false);
    r.onerror  = (e) => {
      const msgs = {
        'not-allowed': 'Microphone permission denied — click Allow in Chrome.',
        'no-speech':   'No speech detected — please speak clearly.',
        'network':     'Network error during voice recognition.'
      };
      setError(msgs[e.error] || `Voice error: ${e.error}`);
      setIsListening(false);
    };
    recognitionRef.current = r;
    r.start();
  }, [isSupported]);

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop();
    setIsListening(false);
  }, []);

  const speak = useCallback((text) => {
    if (!window.speechSynthesis || !text) return;
    synthRef.current.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US'; u.rate = 0.93; u.pitch = 1.0;
    const best = voicesRef.current.find(v => v.name.includes('Google US English'))
              || voicesRef.current.find(v => v.lang === 'en-US')
              || null;
    if (best) u.voice = best;
    u.onstart = () => setIsSpeaking(true);
    u.onend   = () => setIsSpeaking(false);
    u.onerror = () => setIsSpeaking(false);
    synthRef.current.speak(u);
  }, []);

  const stopSpeaking = useCallback(() => {
    synthRef.current.cancel();
    setIsSpeaking(false);
  }, []);

  return {
    isListening, isSpeaking, transcript, error, isSupported,
    startListening, stopListening, speak, stopSpeaking,
    setTranscript, setError
  };
}
