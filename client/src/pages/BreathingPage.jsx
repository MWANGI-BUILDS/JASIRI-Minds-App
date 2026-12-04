import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { api } from '../lib/api.js';
import { formatTime, getPhase } from '../lib/breathing.js';

const R = 112;
const CIRC = 2 * Math.PI * R;

export default function BreathingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [exercise, setExercise] = useState(null);
  const [error, setError] = useState('');
  const [elapsed, setElapsed] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => { api(`/exercises/${id}`).then(setExercise).catch((e) => setError(e.message)); }, [id]);

  const total = exercise ? exercise.durationMin * 60 : 0;
  const finished = exercise && elapsed >= total;

  useEffect(() => {
    if (!playing || !exercise || finished) return;
    const t = setInterval(() => setElapsed((e) => Math.min(e + 1, total)), 1000);
    return () => clearInterval(t);
  }, [playing, exercise, finished, total]);

  const phase = useMemo(() => (exercise ? getPhase(elapsed, exercise) : null), [elapsed, exercise]);
  const skip = (secs) => setElapsed((e) => Math.max(0, Math.min(total, e + secs)));

  if (error) return <div className="phone player"><div className="error" style={{ marginTop: 40 }}>{error}</div><Link to="/home">Back home</Link></div>;
  if (!exercise) return <div className="phone center-screen"><p className="muted">Loading…</p></div>;

  const offset = CIRC * (1 - phase.progress);
  const pct = total ? (elapsed / total) * 100 : 0;

  return (
    <div className="phone player">
      <div className="player-top">
        <button className="icon-btn" onClick={() => navigate(-1)} aria-label="Go back"><Icon name="back" /></button>
        <span className="pill">{exercise.category}</span>
        <span style={{ width: 40 }} />
      </div>

      <div className="ring" role="timer" aria-live="off">
        <svg viewBox="0 0 250 250" aria-hidden="true">
          <circle className="ring-track" cx="125" cy="125" r={R} />
          <circle className="ring-bar" cx="125" cy="125" r={R} strokeDasharray={CIRC} strokeDashoffset={offset} />
        </svg>
        <div className={`ring-inner${playing && !finished ? ' pulse' : ''}`} style={{ '--phase-secs': `${phase.secondsLeft || 4}s` }}>
          <div className="ring-label">{finished ? 'Well done' : phase.label}</div>
          <div className="ring-sub">{finished ? 'Session complete' : `${phase.secondsLeft} second${phase.secondsLeft === 1 ? '' : 's'}`}</div>
        </div>
      </div>

      <h1 className="player-title">{exercise.title}</h1>
      <p className="muted small" style={{ textAlign: 'center', marginTop: -10, marginBottom: 18 }}>{exercise.description}</p>

      <div className="seek">
        <div className="seek-bar" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={elapsed}>
          <div className="seek-fill" style={{ width: `${pct}%` }} />
          <div className="seek-dot" style={{ left: `${pct}%` }} />
        </div>
        <div className="seek-times"><span>{formatTime(elapsed)}</span><span>{formatTime(total)}</span></div>
      </div>

      <div className="controls">
        <button className="skip" onClick={() => skip(-15)} aria-label="Back 15 seconds"><Icon name="rewind" size={40} /><small>15</small></button>
        <button className="play" onClick={() => { if (finished) setElapsed(0); setPlaying((p) => (finished ? true : !p)); }} aria-label={playing && !finished ? 'Pause' : 'Play'}>
          <Icon name={playing && !finished ? 'pause' : 'play'} size={28} fill={!(playing && !finished)} />
        </button>
        <button className="skip" onClick={() => skip(30)} aria-label="Forward 30 seconds"><Icon name="forward" size={40} /><small>30</small></button>
      </div>

      {finished && (
        <div className="done">
          <p>How do you feel now?</p>
          <Link className="btn btn-primary" to="/checkin">Log a check-in</Link>
        </div>
      )}
    </div>
  );
}
