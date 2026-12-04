import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import Logo from '../components/Logo.jsx';
import ExerciseArt from '../components/ExerciseArt.jsx';
import ExerciseCard from '../components/ExerciseCard.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../lib/api.js';
import { toggleFavourite } from '../lib/useExercises.js';

function NewPlanModal({ exercises, onClose, onCreated }) {
  const [name, setName] = useState('');
  const [selected, setSelected] = useState([]);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const toggle = (id) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  async function save(e) {
    e.preventDefault();
    setError(''); setBusy(true);
    try { await api('/plans', { method: 'POST', body: { name, exerciseIds: selected } }); onCreated(); }
    catch (err) { setError(err.message); setBusy(false); }
  }

  return (
    <div className="modal-back" onClick={onClose}>
      <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={save} role="dialog" aria-label="Create plan">
        <h2>Create a plan</h2>
        <p className="muted small" style={{ margin: '4px 0 12px' }}>Pick the exercises you want in your routine, in the order you choose them.</p>
        {error && <div className="error" role="alert">{error}</div>}
        <label className="field">Plan name
          <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Morning reset" required minLength={2} />
        </label>
        <div style={{ margin: '12px 0' }}>
          {exercises.map((ex) => (
            <label className="pick" key={ex.id}>
              <input type="checkbox" checked={selected.includes(ex.id)} onChange={() => toggle(ex.id)} />
              <span>{ex.title} <span className="muted small">· {ex.durationMin} min</span></span>
            </label>
          ))}
        </div>
        <div className="row">
          <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" disabled={busy || selected.length === 0}>{busy ? 'Saving…' : 'Save plan'}</button>
        </div>
      </form>
    </div>
  );
}

export default function HomePage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [plans, setPlans] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [allExercises, setAllExercises] = useState([]);
  const [showAllPlans, setShowAllPlans] = useState(false);
  const [modal, setModal] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      const [p, r, all] = await Promise.all([api('/plans'), api('/exercises/recommended'), api('/exercises')]);
      setPlans(p); setRecommended(r); setAllExercises(all);
    } catch (e) { setError(e.message); }
  }, []);
  useEffect(() => { load(); }, [load]);

  async function fav(ex) {
    try { await toggleFavourite(ex); setRecommended((rs) => rs.map((r) => (r.id === ex.id ? { ...r, favourite: !r.favourite } : r))); }
    catch (e) { setError(e.message); }
  }

  async function removePlan(id) {
    try { await api(`/plans/${id}`, { method: 'DELETE' }); setPlans((ps) => ps.filter((p) => p.id !== id)); }
    catch (e) { setError(e.message); }
  }

  const visiblePlans = showAllPlans ? plans : plans.slice(0, 5);

  return (
    <>
      <div className="greeting">
        <div><p>Hello, {user.name.split(' ')[0]}</p><h1>How are you today?</h1></div>
        <Logo size="md" />
      </div>
      {error && <div className="error" style={{ marginTop: 12 }}>{error}</div>}

      <Link to="/checkin" className="card row" style={{ marginTop: 16, textDecoration: 'none', color: 'inherit' }}>
        <span><b>Daily check-in</b><br /><span className="muted small">Log your mood and see your week</span></span>
        <span className="pill">Start</span>
      </Link>

      <div className="section-head">
        <h2>Personalized Plans</h2>
        {plans.length > 1 && <button className="link-btn" onClick={() => setShowAllPlans((v) => !v)}>{showAllPlans ? 'Show less' : 'View all'}</button>}
      </div>
      {plans.length === 0 ? (
        <div className="empty">You have no plans yet. Create one to chain your favourite exercises into a routine.</div>
      ) : (
        <div className="h-scroll">
          {visiblePlans.map((p) => (
            <div className="plan-card" key={p.id}>
              <button className="ex-open" onClick={() => navigate(`/breathe/${p.exercises[0].exerciseId}`)} aria-label={`Start plan ${p.name}`}>
                <div className="ex-art"><ExerciseArt theme={p.exercises[0].exercise.theme} /></div>
              </button>
              <div className="plan-body">
                <div><div className="plan-name">{p.name}</div><div className="muted small">{p.exercises.length} exercise{p.exercises.length > 1 ? 's' : ''}</div></div>
                <button className="icon-btn" onClick={() => removePlan(p.id)} aria-label={`Delete plan ${p.name}`}><Icon name="trash" size={18} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
      <button className="btn btn-primary btn-block plan-add" onClick={() => setModal(true)}><Icon name="plus" size={18} /> Create New Plan</button>

      <div className="section-head">
        <h2>Recommended Exercises</h2>
        <button className="link-btn" onClick={() => navigate('/explore')}>View all</button>
      </div>
      <div className="grid-2">
        {recommended.slice(0, 4).map((ex) => <ExerciseCard key={ex.id} exercise={ex} onToggleFavourite={fav} />)}
      </div>

      <p className="small muted" style={{ marginTop: 24, textAlign: 'center' }}>Feeling overwhelmed? <Link to="/support">See support lines</Link></p>

      {modal && <NewPlanModal exercises={allExercises} onClose={() => setModal(false)} onCreated={() => { setModal(false); load(); }} />}
    </>
  );
}
