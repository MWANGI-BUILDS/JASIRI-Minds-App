import { useState } from 'react';
import MoodTab from './checkin/MoodTab.jsx';
import JournalTab from './checkin/JournalTab.jsx';

export default function CheckInPage() {
  const [tab, setTab] = useState('mood');
  return (
    <>
      <h1 className="page-title">Check-in</h1>
      <div className="tabs" role="tablist">
        <button role="tab" aria-selected={tab === 'mood'} className={`tab${tab === 'mood' ? ' on' : ''}`} onClick={() => setTab('mood')}>Mood</button>
        <button role="tab" aria-selected={tab === 'journal'} className={`tab${tab === 'journal' ? ' on' : ''}`} onClick={() => setTab('journal')}>Journal</button>
      </div>
      {tab === 'mood' ? <MoodTab /> : <JournalTab />}
    </>
  );
}
