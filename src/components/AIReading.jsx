/**
 * AIReading.jsx — Combined Myanmar Astrology AI Reading
 * Calls Google Gemini (user's own API key) and renders a Burmese-language 5-section narrative.
 */

import { useState, useRef } from 'react';
import { buildMyanmarAIPrompt } from '../engine/prompt.js';
import { C, F } from '../theme.js';
import { geminiGenerate, saveGeminiKey, clearGeminiKey, useGeminiKey } from '../services/gemini.js';

// Alias theme tokens used in this component
const accent  = C.primary;
const muted   = C.textSoft;
const heading = C.text;
const card    = C.bgCard;
const bodyF   = F.sans;
const headF   = F.serif;

// ─── Gemini call (user's own API key) ───────────────────────────────────────

function callAI(prompt, signal) {
  return geminiGenerate({
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.75,
    maxTokens: 16384,
    signal,
  });
}

// ─── Gemini API key box ──────────────────────────────────────────────────────

function GeminiKeyBox() {
  const { key, model } = useGeminiKey();
  const [editing, setEditing] = useState(false);
  const [value,   setValue]   = useState('');
  const [busy,    setBusy]    = useState(false);
  const [error,   setError]   = useState('');

  async function save(e) {
    e.preventDefault();
    setBusy(true); setError('');
    try {
      await saveGeminiKey(value);
      setValue(''); setEditing(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  const linkBtn = { background: 'none', border: 'none', color: accent, cursor: 'pointer', textDecoration: 'underline', padding: 0, fontFamily: bodyF, fontSize: '0.8rem' };

  if (key && !editing) {
    return (
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, fontSize: '0.8rem', color: muted, marginBottom: '0.8rem' }}>
        <span>🔑 Gemini · {model.replace(/^models\//, '')}</span>
        <button type="button" style={linkBtn} onClick={() => setEditing(true)}>ပြောင်းမည်</button>
        <button type="button" style={linkBtn} onClick={clearGeminiKey}>ဖျက်မည်</button>
      </div>
    );
  }

  return (
    <form onSubmit={save} style={{ background: C.bg, border: `1px solid ${accent}`, borderRadius: 10, padding: '0.9rem 1rem', marginBottom: '1rem' }}>
      <div style={{ fontWeight: 700, color: accent, marginBottom: 4 }}>🔑 Gemini API Key ထည့်ပါ</div>
      <p style={{ margin: '0 0 0.6rem', fontSize: '0.82rem', color: muted, lineHeight: 1.6 }}>
        AI ဟောကိန်းအတွက် သင့်ကိုယ်ပိုင် Gemini API key လိုအပ်ပါသည်။ Key ကို ဤ browser တွင်သာ သိမ်းထားပြီး Google သို့သာ တိုက်ရိုက်ပို့ပါသည်။
      </p>
      <div style={{ display: 'flex', gap: 8 }}>
        <input
          type="password"
          autoComplete="off"
          spellCheck={false}
          placeholder="AIza..."
          value={value}
          onChange={e => setValue(e.target.value)}
          disabled={busy}
          style={{ flex: 1, minWidth: 0, padding: '0.6rem 0.8rem', borderRadius: 8, border: `1px solid ${C.border}`, fontFamily: bodyF, fontSize: '0.95rem' }}
        />
        <button
          type="submit"
          disabled={busy || !value.trim()}
          style={{ border: 'none', borderRadius: 8, padding: '0.6rem 1.1rem', background: accent, color: '#fff', fontWeight: 600, fontFamily: bodyF, cursor: 'pointer', opacity: busy || !value.trim() ? 0.6 : 1 }}
        >
          {busy ? '...' : 'သိမ်းမည်'}
        </button>
      </div>
      {error && <div style={{ color: '#c0392b', fontSize: '0.82rem', marginTop: 6 }}>⚠️ {error}</div>}
      <a href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer" style={{ display: 'inline-block', marginTop: 8, fontSize: '0.82rem', color: accent }}>
        Google AI Studio တွင် အခမဲ့ key ယူရန် ↗
      </a>
    </form>
  );
}

// ─── Simple Markdown renderer (bold, headers, bullets) ───────────────────────

function MyanmarReading({ text }) {
  const lines = text.split('\n');
  return (
    <div style={{ lineHeight: '1.85', fontSize: '1.025rem' }}>
      {lines.map((line, i) => {
        if (!line.trim()) return <div key={i} style={{ height: '0.6em' }} />;

        // bold headers **text**
        if (/^\*\*(.*)\*\*$/.test(line.trim())) {
          const content = line.trim().replace(/^\*\*|\*\*$/g, '');
          return (
            <p key={i} style={{ fontWeight: 700, color: accent, margin: '1.1em 0 0.3em' }}>
              {content}
            </p>
          );
        }

        // horizontal rule
        if (/^---+$/.test(line.trim())) return <hr key={i} style={{ border: 'none', borderTop: `1px solid ${C.border}`, margin: '0.8em 0' }} />;

        // bullet
        if (/^[-•]/.test(line.trim())) {
          const content = renderInline(line.replace(/^[-•]\s*/, ''));
          return (
            <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 4 }}>
              <span style={{ color: accent, flexShrink: 0 }}>•</span>
              <span>{content}</span>
            </div>
          );
        }

        return <p key={i} style={{ margin: '0.2em 0' }}>{renderInline(line)}</p>;
      })}
    </div>
  );
}

function renderInline(text) {
  // Split on **bold** markers
  const parts = text.split(/\*\*(.*?)\*\*/g);
  return parts.map((p, i) =>
    i % 2 === 1 ? <strong key={i}>{p}</strong> : p
  );
}

// ─── AIReading Card ───────────────────────────────────────────────────────────

export default function AIReading({ input, nakResult, mahaboteResult, bhumma, birthChart, kasitChart, agePeriod }) {
  const [reading,  setReading]  = useState(null);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState(null);
  const abortRef = useRef(null);
  const { key }  = useGeminiKey();

  async function handleGenerate() {
    if (loading) {
      abortRef.current?.abort();
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    setReading(null);

    const controller  = new AbortController();
    abortRef.current  = controller;

    try {
      const prompt  = buildMyanmarAIPrompt(input, nakResult, mahaboteResult, bhumma, birthChart, kasitChart, agePeriod);
      const result  = await callAI(prompt, controller.signal);
      setReading(result);
    } catch (e) {
      if (e.name !== 'AbortError') setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  function handlePrint() {
    const w = window.open('', '_blank', 'width=800,height=700');
    w.document.write(`<!DOCTYPE html><html><head>
      <meta charset="utf-8"/>
      <title>မြန်မာ့ နက္ခတ် ဗေဒင် — AI ဟောကိန်း</title>
      <style>
        body { font-family: 'Padauk', 'Pyidaungsu', sans-serif; max-width: 680px; margin: 2rem auto; line-height: 1.8; color: #333; }
        h2 { color: #7b4f2e; }
        strong { color: #7b4f2e; }
        hr { border-top: 1px solid #ddd; }
      </style>
    </head><body>
      <h2>🔮 မြန်မာ့ နက္ခတ် ဗေဒင် — AI ဟောကိန်း</h2>
      <p><strong>မွေးနေ့:</strong> ${input.birthDate} | <strong>အသက်:</strong> ${input.age} နှစ်</p>
      <hr/>
      ${reading.replace(/\n/g, '<br/>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}
    </body></html>`);
    w.document.close();
    w.print();
  }

  // ── Styles ──────────────────────────────────────────────────────────────────
  const cardStyle = {
    background: card,
    borderRadius: 16,
    padding: '1.5rem',
    boxShadow: C.shadow,
    border: `1px solid ${C.border}`,
  };

  const btnBase = {
    border: 'none',
    borderRadius: 10,
    padding: '0.7rem 1.4rem',
    fontFamily: bodyF,
    fontSize: '1rem',
    cursor: 'pointer',
    fontWeight: 600,
    transition: 'opacity .15s',
  };

  return (
    <div style={cardStyle}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '1rem' }}>
        <span style={{ fontSize: '1.6rem' }}>🔮</span>
        <div>
          <h3 style={{ margin: 0, color: heading, fontFamily: headF, fontSize: '1.2rem' }}>
            AI ဟောကိန်း
          </h3>
          <p style={{ margin: 0, fontSize: '0.82rem', color: muted }}>
            နက္ခတ် + မဟာဘုတ် + ဘုမ္မိ ပေါင်းစပ်ဆန်းစစ်ချက် (မြန်မာဘာသာ)
          </p>
        </div>
      </div>

      <GeminiKeyBox />

      {/* Generate Button */}
      <button
        onClick={handleGenerate}
        disabled={!key && !loading}
        style={{
          ...btnBase,
          background: loading ? '#c0392b' : accent,
          color: '#fff',
          width: '100%',
          marginBottom: '1rem',
          opacity: !key && !loading ? 0.5 : 1,
          cursor: !key && !loading ? 'not-allowed' : 'pointer',
        }}
      >
        {loading ? '⏹ ရပ်တန့်မည်' : reading !== null ? '🔄 ထပ်မံဖတ်ရှုမည်' : '✨ AI ဟောကိန်း ဖတ်မည်'}
      </button>

      {/* Loading */}
      {loading && (
        <div style={{ textAlign: 'center', padding: '1.5rem 0', color: muted }}>
          <div style={{ marginBottom: 8, fontSize: '1.4rem' }}>🌙</div>
          <div style={{ fontSize: '0.9rem' }}>AI ကြည့်ရှုနေသည်...</div>
          <div style={{ fontSize: '0.78rem', marginTop: 4, color: '#bbb' }}>ကျေးဇူးပြု၍ ခဏစောင့်ပါ</div>
        </div>
      )}

      {/* Error */}
      {error && (
        <div style={{
          background: '#fff0f0', border: '1px solid #f5c6c6', borderRadius: 8,
          padding: '0.8rem 1rem', color: '#c0392b', fontSize: '0.88rem'
        }}>
          ⚠️ {error}
        </div>
      )}

      {/* Reading Output */}
      {reading !== null && !loading && (
        <div>
          <div style={{
            borderTop: `2px solid ${C.border}`, paddingTop: '1rem', marginTop: '0.5rem'
          }}>
            <MyanmarReading text={reading} />
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: 8, marginTop: '1.2rem', flexWrap: 'wrap' }}>
            <button onClick={handlePrint} style={{ ...btnBase, background: '#f0ebe3', color: C.text, fontSize: '0.88rem', padding: '0.5rem 1rem' }}>
              🖨️ ပရင့်ထုတ်မည်
            </button>
            <button
              onClick={() => navigator.clipboard.writeText(reading)}
              style={{ ...btnBase, background: '#f0ebe3', color: C.text, fontSize: '0.88rem', padding: '0.5rem 1rem' }}
            >
              📋 ကူးယူမည်
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
