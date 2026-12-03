import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { api } from '../lib/api.js';

export default function SupportPage() {
  const navigate = useNavigate();
  const [country, setCountry] = useState('KE');
  const [contacts, setContacts] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    setError('');
    api(`/support?country=${country}`).then(setContacts).catch((e) => setError(e.message));
  }, [country]);

  return (
    <div className="phone">
      <div className="content" style={{ paddingBottom: 32 }}>
        <button className="icon-btn" onClick={() => navigate(-1)} aria-label="Go back"><Icon name="back" /></button>
        <h1 className="page-title">Get support now</h1>
        <p className="muted" style={{ marginBottom: 14 }}>
          If you are in danger or thinking about ending your life, call your local emergency number straight away.
          JASIRI Minds is not a medical service and cannot diagnose or treat any condition.
        </p>
        <div className="chips">
          {[['KE', 'Kenya'], ['ZA', 'South Africa']].map(([code, label]) => (
            <button key={code} className={`chip${country === code ? ' on' : ''}`} onClick={() => setCountry(code)}>{label}</button>
          ))}
        </div>
        {error && <div className="error">{error}</div>}
        <div className="stack">
          {contacts.map((c) => (
            <div className="card contact" key={c.id}>
              <h3>{c.name}</h3>
              <p className="muted small">{c.description}</p>
              <div className="row" style={{ marginTop: 10 }}>
                <span className="pill">{c.hours}</span>
                <a className="btn btn-primary btn-sm" href={`tel:${c.phone.replace(/\s/g, '')}`}><Icon name="phone" size={16} /> {c.phone}</a>
              </div>
            </div>
          ))}
        </div>
        <p className="small muted" style={{ marginTop: 18 }}><Link to="/login">Back to JASIRI Minds</Link></p>
      </div>
    </div>
  );
}
