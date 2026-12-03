import { useCallback, useEffect, useState } from 'react';
import { api } from '../lib/api.js';

const fmt = (iso) => new Date(iso).toLocaleString(undefined, { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState(null);

  const load = useCallback(() => api('/events').then(setEvents).catch((e) => setError(e.message)).finally(() => setLoading(false)), []);
  useEffect(() => { load(); }, [load]);

  async function toggle(ev) {
    setBusyId(ev.id); setError('');
    try { await api(`/events/${ev.id}/rsvp`, { method: ev.joined ? 'DELETE' : 'POST' }); await load(); }
    catch (e) { setError(e.message); }
    finally { setBusyId(null); }
  }

  return (
    <>
      <h1 className="page-title">Events</h1>
      {error && <div className="error" role="alert" style={{ marginBottom: 12 }}>{error}</div>}
      {loading ? <p className="muted">Loading…</p> : events.length === 0 ? (
        <div className="empty">No upcoming events right now. Check back soon.</div>
      ) : (
        <div className="stack">
          {events.map((ev) => (
            <article className="card event" key={ev.id}>
              <span className="pill">{fmt(ev.startsAt)}</span>
              <h3 style={{ marginTop: 8 }}>{ev.title}</h3>
              <p className="muted small">{ev.description}</p>
              <p className="small" style={{ marginTop: 6 }}>{ev.location}</p>
              <div className="row" style={{ marginTop: 12 }}>
                <span className="muted small">{ev.spotsLeft > 0 ? `${ev.spotsLeft} spots left` : 'Full'}</span>
                <button
                  className={`btn btn-sm ${ev.joined ? 'btn-ghost' : 'btn-primary'}`}
                  disabled={busyId === ev.id || (!ev.joined && ev.spotsLeft === 0)}
                  onClick={() => toggle(ev)}
                >
                  {ev.joined ? 'Cancel RSVP' : ev.spotsLeft === 0 ? 'Full' : 'RSVP'}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
