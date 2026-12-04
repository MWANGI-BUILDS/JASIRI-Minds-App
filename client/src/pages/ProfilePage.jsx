import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ExerciseCard from '../components/ExerciseCard.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../lib/api.js';
import { toggleFavourite } from '../lib/useExercises.js';

export default function ProfilePage() {
  const { user, setUser, logout } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState(user.name);
  const [country, setCountry] = useState(user.country);
  const [favs, setFavs] = useState([]);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  useEffect(() => { api('/exercises/favourites/mine').then(setFavs).catch((e) => setError(e.message)); }, []);

  async function save(e) {
    e.preventDefault();
    setError(''); setMsg('');
    try { const u = await api('/users/me', { method: 'PATCH', body: { name, country } }); setUser({ ...user, ...u }); setMsg('Profile saved.'); }
    catch (err) { setError(err.message); }
  }
  async function unfav(ex) {
    try { await toggleFavourite(ex); setFavs((fs) => fs.filter((f) => f.id !== ex.id)); } catch (err) { setError(err.message); }
  }

  return (
    <>
      <div className="row" style={{ justifyContent: 'flex-start', gap: 14 }}>
        <div className="avatar" aria-hidden="true">{user.name[0].toUpperCase()}</div>
        <div><h1 style={{ fontSize: '1.3rem' }}>{user.name}</h1><p className="muted small">{user.email}{user.role === 'ADMIN' ? ' · Admin' : ''}</p></div>
      </div>

      <form className="card form" onSubmit={save}>
        {error && <div className="error">{error}</div>}
        {msg && <div className="notice" role="status">{msg}</div>}
        <label className="field">Name<input className="input" value={name} onChange={(e) => setName(e.target.value)} required minLength={2} /></label>
        <label className="field">Country
          <select className="input" value={country} onChange={(e) => setCountry(e.target.value)}>
            <option value="KE">Kenya</option><option value="ZA">South Africa</option>
          </select>
        </label>
        <button className="btn btn-primary">Save changes</button>
      </form>

      <div className="section-head"><h2>Saved exercises</h2></div>
      {favs.length === 0 ? <div className="empty">Bookmark exercises on Home or Explore and they will appear here.</div> : (
        <div className="grid-2">{favs.map((ex) => <ExerciseCard key={ex.id} exercise={ex} onToggleFavourite={unfav} />)}</div>
      )}

      <div className="stack" style={{ marginTop: 24 }}>
        <Link className="btn btn-ghost" to="/support">Support lines</Link>
        <button className="btn btn-danger" onClick={() => { logout(); navigate('/login', { replace: true }); }}>Log out</button>
      </div>
    </>
  );
}
