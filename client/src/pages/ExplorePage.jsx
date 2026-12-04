import { useEffect, useState } from 'react';
import ExerciseCard from '../components/ExerciseCard.jsx';
import { api } from '../lib/api.js';
import { toggleFavourite } from '../lib/useExercises.js';

const CATEGORIES = ['All', 'Stress', 'Sleep', 'Focus'];

export default function ExplorePage() {
  const [q, setQ] = useState('');
  const [debounced, setDebounced] = useState('');
  const [category, setCategory] = useState('All');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => { const t = setTimeout(() => setDebounced(q), 300); return () => clearTimeout(t); }, [q]);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (debounced) params.set('q', debounced);
    if (category !== 'All') params.set('category', category);
    api(`/exercises?${params}`).then(setItems).catch((e) => setError(e.message)).finally(() => setLoading(false));
  }, [debounced, category]);

  async function fav(ex) {
    try { await toggleFavourite(ex); setItems((xs) => xs.map((x) => (x.id === ex.id ? { ...x, favourite: !x.favourite } : x))); }
    catch (e) { setError(e.message); }
  }

  return (
    <>
      <h1 className="page-title">Explore</h1>
      <input className="input search" type="search" placeholder="Search exercises" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search exercises" />
      <div className="chips" role="group" aria-label="Filter by category">
        {CATEGORIES.map((c) => <button key={c} className={`chip${category === c ? ' on' : ''}`} onClick={() => setCategory(c)}>{c}</button>)}
      </div>
      {error && <div className="error">{error}</div>}
      {loading ? <p className="muted">Loading…</p> : items.length === 0 ? (
        <div className="empty">No exercises match your search. Try a different word or clear the filter.</div>
      ) : (
        <div className="grid-2">{items.map((ex) => <ExerciseCard key={ex.id} exercise={ex} onToggleFavourite={fav} />)}</div>
      )}
    </>
  );
}
