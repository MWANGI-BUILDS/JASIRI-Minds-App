import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../lib/api.js';

const MOODS = [
  { score: 1, emoji: '😣', label: 'Struggling' },
  { score: 2, emoji: '😔', label: 'Low' },
  { score: 3, emoji: '😐', label: 'Okay' },
  { score: 4, emoji: '🙂', label: 'Good' },
  { score: 5, emoji: '😄', label: 'Great' },
];
const TREND_TEXT = {
  improving: 'Your mood is trending up compared with last week.',
  steady: 'Your mood is steady compared with last week.',
  declining: 'Your mood dipped compared with last week. Be gentle with yourself.',
  not_enough_data: 'Check in on a few more days to see your trend.',
};

export default function MoodTab() {
  const [score, setScore] = useState(null);
  const [note, setNote] = useState('');
  const [insights, setInsights] = useState(null);
  const [saved, setSaved] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const loadInsights = useCallback(() => api('/mood/insights').then(setInsights).catch((e) => setError(e.message)), []);
  useEffect(() => { loadInsights(); }, [loadInsights]);

  async function save(e) {
    e.preventDefault();
    setError(''); setBusy(true);
    try { await api('/mood', { method: 'POST', body: { score, note: note || undefined } }); setSaved(score); setNote(''); await loadInsights(); }
    catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  return (
    <>
      <form onSubmit={save} className="card">
        <h2 style={{ fontSize: '1.05rem' }}>How are you feeling?</h2>
        <div className="moods" role="radiogroup" aria-label="Mood">
          {MOODS.map((m) => (
            <button type="button" key={m.score} role="radio" aria-checked={score === m.score} className={`mood${score === m.score ? ' on' : ''}`} onClick={() => setScore(m.score)}>
              <span className="emoji">{m.emoji}</span>{m.label}
            </button>
          ))}
        </div>
        <textarea className="input" style={{ minHeight: 70 }} maxLength={280} placeholder="Add a short note (optional)" value={note} onChange={(e) => setNote(e.target.value)} />
        {error && <div className="error" style={{ marginTop: 10 }}>{error}</div>}
        <button className="btn btn-primary btn-block" style={{ marginTop: 12 }} disabled={!score || busy}>{busy ? 'Saving…' : 'Save check-in'}</button>
      </form>

      {saved !== null && saved <= 2 && (
        <div className="notice" style={{ marginTop: 14 }} role="status">
          Thank you for being honest. If things feel heavy, talking to someone can help. <Link to="/support">See support lines</Link>.
        </div>
      )}
      {saved !== null && saved > 2 && <div className="notice" style={{ marginTop: 14 }} role="status">Check-in saved.</div>}

      {insights && (
        <section className="card" style={{ marginTop: 16 }}>
          <h2 style={{ fontSize: '1.05rem' }}>Your week</h2>
          <div className="stats">
            <div className="stat"><b>{insights.streak}</b><span>day streak</span></div>
            <div className="stat"><b>{insights.averageThisWeek ?? '–'}</b><span>avg mood</span></div>
            <div className="stat"><b>{insights.checkInsThisWeek}</b><span>check-ins</span></div>
          </div>
          <p className="muted small" style={{ marginTop: 12 }}>{TREND_TEXT[insights.trend]}</p>
        </section>
      )}
    </>
  );
}
