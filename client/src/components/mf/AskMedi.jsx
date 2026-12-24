import { useEffect, useState } from 'react';
import { askAssistant } from '../../api/assistant.js';

export default function AskMedi() {
  const [open, setOpen] = useState(false);
  const [pill, setPill] = useState(true);
  const [q, setQ] = useState('');
  const [msgs, setMsgs] = useState([{ from: 'bot', text: "Hi! Ask me a basic question about a medicine. I can't diagnose or prescribe." }]);
  const toggle = () => setOpen((o) => !o);
    useEffect(() => {
    if (!open) return;
    const closeOutside = (e) => {
      if (!e.target.closest('#chat, #fab')) setOpen(false);
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [open]);
  const send = async (text) => {
    if (!text.trim()) return;
    setQ('');
    setMsgs((m) => [...m, { from: 'me', text }]);
    const answer = await askAssistant(text);
    setMsgs((m) => [...m, { from: 'bot', ...answer }]);
  };
  return (
    <>
<div id="fab" className={open ? 'is-open' : ''}>
        <div className={pill ? 'fab-pill-wrap' : 'fab-pill-wrap hide'}>
            <button type="button" className="fab-pill" onClick={toggle}><i></i>Ask Medi</button>
            <button type="button" className="fab-pill-close" onClick={() => setPill(false)} aria-label="Hide Ask Medi label" title="Hide label">×</button>
        </div>
        <button type="button" className="fab-avatar" onClick={toggle} aria-label="Open Ask Medi medicine assistant">
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="mfBlobGrad" cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="48%" stopColor="#2563EB" />
          <stop offset="85%" stopColor="#1A47B8" />
          <stop offset="100%" stopColor="#0F2A6B" />
        </radialGradient>
        <linearGradient id="mfShine" x1="20" y1="12" x2="55" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="mfEyeGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="55%" stopColor="#1A47B8" />
          <stop offset="100%" stopColor="#0F2A6B" />
        </radialGradient>
      </defs>
      <path d="M40 10C53 10 62 18 65 28C68 38 71 48 63 59C55 70 43 72 30 69C17 66 9 56 10 42C11 28 19 23 26 16C31 11 35 10 40 10Z" fill="url(#mfBlobGrad)" stroke="#93C5FD" strokeWidth="1.8" />
      <path d="M24 22C29 16 37 14 45 15C38 19 30 23 22 30C21 27 22 24 24 22Z" fill="url(#mfShine)" />
      <rect x="20" y="31" width="38" height="23" rx="11.5" fill="#F8FAFC" stroke="#DBEAFE" strokeWidth="1.5" />
      <g className="bot-eye">
        <ellipse cx="31.5" cy="42.5" rx="4.2" ry="4.8" fill="url(#mfEyeGrad)" />
        <circle cx="30" cy="40.6" r="1.5" fill="#FFFFFF" />
        <ellipse cx="46.5" cy="42.5" rx="4.2" ry="4.8" fill="url(#mfEyeGrad)" />
        <circle cx="45" cy="40.6" r="1.5" fill="#FFFFFF" />
      </g>
      <g transform="translate(53, 18)">
        <rect x="4" y="0" width="5.5" height="13.5" rx="2.75" fill="#FFFFFF" />
        <rect x="0" y="4" width="13.5" height="5.5" rx="2.75" fill="#FFFFFF" />
      </g>
      <circle cx="58" cy="59" r="1.8" fill="#E0F2FE" opacity="0.9" />
      <circle cx="54" cy="63" r="1.1" fill="#E0F2FE" opacity="0.75" />
    </svg>
  </button>
    </div>

    <div id="chat" className={open ? '' : 'hide'}>
        <div className="ch">
            <div><b>Medicine Assistant</b><small>Answers only from trusted sources</small></div>
            <button onClick={toggle} aria-label="Close">×</button>
        </div>
        <div id="msgs">
{msgs.map((m, i) => (<div key={i} className={`m ${m.from}`}>{m.text}{m.source && <small>Source: {m.source}</small>}</div>))}
</div>
<div className="qs">{['paracetamol', 'metformin'].map((n) => <button type="button" className="chip" key={n} onClick={() => send(`What is ${n}?`)}>What is {n}?</button>)}</div>
<form onSubmit={(e) => { e.preventDefault(); send(q); }} className="cf">
            <input id="cq" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ask about a medicine" aria-label="Message" />
            <button className="btn sm">Send</button>
        </form>
    </div>
    
    </>
  );
}
