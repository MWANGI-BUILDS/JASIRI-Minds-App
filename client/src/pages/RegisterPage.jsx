import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import Logo from '../components/Logo.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function RegisterPage() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', country: 'KE' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  if (user) return <Navigate to="/home" replace />;

  async function submit(e) {
    e.preventDefault();
    setError(''); setBusy(true);
    try { await register(form); navigate('/home', { replace: true }); }
    catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  return (
    <div className="phone auth">
      <Logo size="lg" />
      <h1>Create your account</h1>
      <p className="muted">Your journal is encrypted and only you can read it.</p>
      <form className="form" onSubmit={submit}>
        {error && <div className="error" role="alert">{error}</div>}
        <label className="field">Name
          <input className="input" value={form.name} onChange={set('name')} required minLength={2} autoComplete="name" />
        </label>
        <label className="field">Email
          <input className="input" type="email" value={form.email} onChange={set('email')} required autoComplete="email" />
        </label>
        <label className="field">Password (8+ characters)
          <input className="input" type="password" value={form.password} onChange={set('password')} required minLength={8} autoComplete="new-password" />
        </label>
        <label className="field">Country (for local support lines)
          <select className="input" value={form.country} onChange={set('country')}>
            <option value="KE">Kenya</option>
            <option value="ZA">South Africa</option>
          </select>
        </label>
        <button className="btn btn-primary btn-block" disabled={busy}>{busy ? 'Creating…' : 'Create account'}</button>
      </form>
      <p className="small muted" style={{ marginTop: 18 }}>Already have an account? <Link to="/login">Log in</Link></p>
    </div>
  );
}
