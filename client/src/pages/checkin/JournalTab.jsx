import { useCallback, useEffect, useState } from 'react';
import Icon from '../../components/Icon.jsx';
import { api } from '../../lib/api.js';

export default function JournalTab() {
  const [entries, setEntries] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => api('/journal').then(setEntries).catch((e) => setError(e.message)), []);
  useEffect(() => { load(); }, [load]);

  async function save(e) {
    e.preventDefault();
    setError(''); setBusy(true);
    try { await api('/journal', { method: 'POST', body: { title, content } }); setTitle(''); setContent(''); await load(); }
    catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }
  async function remove(id) {
    try { await api(`/journal/${id}`, { method: 'DELETE' }); setEntries((es) => es.filter((x) => x.id !== id)); }
    catch (err) { setError(err.message); }
  }

  return (
    <>
      <form onSubmit={save} className="card form" style={{ marginTop: 0 }}>
        <p className="muted small">Entries are encrypted. Not even app admins can read them.</p>
        {error && <div className="error">{error}</div>}
        <input className="input" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required maxLength={100} />
        <textarea className="input" placeholder="Write what is on your mind…" value={content} onChange={(e) => setContent(e.target.value)} required maxLength={5000} />
        <button className="btn btn-primary" disabled={busy}>{busy ? 'Saving…' : 'Save entry'}</button>
      </form>
      <div className="stack" style={{ marginTop: 16 }}>
        {entries.length === 0 && <div className="empty">Your journal is empty. Write your first entry above.</div>}
        {entries.map((e) => (
          <article className="card entry" key={e.id}>
            <div className="row"><h3>{e.title}</h3>
              <button className="icon-btn" onClick={() => remove(e.id)} aria-label={`Delete entry ${e.title}`}><Icon name="trash" size={18} /></button>
            </div>
            <p className="muted small">{new Date(e.createdAt).toLocaleDateString()}</p>
            <p style={{ marginTop: 8, whiteSpace: 'pre-wrap' }}>{e.content}</p>
          </article>
        ))}
      </div>
    </>
  );
}
